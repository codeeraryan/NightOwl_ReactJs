import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setUser } from '../store/slices/authSlice';
import { fetchChats, fetchMessages } from '../store/slices/chatSlice';
import { getProfileFull } from '../config/chatLogics';
import { useSocket } from '../hooks/useSocket';
import { ensureUserKeyPair } from '../utils/crypto';
import { ChatSidebar } from '../components/chat/ChatSidebar';
import { ChatWindow } from '../components/chat/ChatWindow';
import { CreateGroupModal } from '../components/CreateGroupModal';
import { ShowProfileModal } from '../components/ShowProfileModal';
import { ShowGroupProfileModal } from '../components/ShowGroupProfileModal';

const ChatScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const selectedChat = useAppSelector((state) => state.chat.selectedChat);
  const { emitMessage } = useSocket();

  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const token = user?.token;
  const userId = user?.Data?._id;
  const serverPublicKey = user?.Data?.publicKey;

  useEffect(() => {
    if (token) {
      dispatch(fetchChats());
    }
  }, [token, dispatch]);

  useEffect(() => {
    if (userId && token && user) {
      ensureUserKeyPair(userId, token, serverPublicKey)
        .then(({ record, rotated }) => {
          if (record.publicKeyJwk !== user.Data.publicKey) {
            dispatch(
              setUser({
                ...user,
                Data: { ...user.Data, publicKey: record.publicKeyJwk },
              })
            );
          }
          if (rotated) {
            toast.warning(
              'A new encryption key was created on this device. Older messages encrypted with the previous key cannot be decrypted here.'
            );
          }
        })
        .catch((err) => {
          console.error('E2EE key setup failed:', err);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, token, serverPublicKey, dispatch]);

  useEffect(() => {
    if (selectedChat?._id) {
      dispatch(fetchMessages(selectedChat._id));
    }
  }, [selectedChat?._id, dispatch]);

  const activeChatProfile =
    selectedChat && !selectedChat.isGroupChat
      ? getProfileFull(selectedChat.users, user)
      : null;

  return (
    <div className="h-full w-full p-2 sm:p-3 md:p-4 flex gap-3 md:gap-4 min-h-0">
      <ChatSidebar onOpenNewGroup={() => setGroupModalOpen(true)} />

      <ChatWindow
        onOpenProfile={() => setProfileModalOpen(true)}
        onEmitMessage={emitMessage}
      />

      {groupModalOpen && <CreateGroupModal setModalActive={setGroupModalOpen} />}

      {profileModalOpen &&
        selectedChat &&
        (selectedChat.isGroupChat ? (
          <ShowGroupProfileModal setModalActive={setProfileModalOpen} />
        ) : (
          <ShowProfileModal
            profileData={activeChatProfile}
            setModalActive={setProfileModalOpen}
          />
        ))}
    </div>
  );
};

export default ChatScreen;
