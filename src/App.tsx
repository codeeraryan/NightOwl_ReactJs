import React from 'react';
import './index.css';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ChatScreen from './screens/ChatScreen';
import Navbar from './components/Navbar';
import { Particles } from './components/ui/particles';
import { useTheme } from './context/ThemeContext';
import { useAppSelector } from './store/hooks';

const AuthRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<HomeScreen />} />
    <Route path="/login" element={<LoginScreen />} />
    <Route path="/register" element={<RegisterScreen />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/chats" element={<ChatScreen />} />
    <Route path="*" element={<Navigate to="/chats" replace />} />
  </Routes>
);

const App: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const { theme } = useTheme();

  return (
    <div className="relative isolate flex flex-col h-[100dvh] w-full overflow-hidden text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      <Particles
        className="!fixed inset-0 -z-10 pointer-events-none"
        accent={0.5}
        accentColor="#a05cff"
        color="#19d3c5"
        count={420}
        drift={0.4}
        softness={0.6}
        wander={1.8}
      />
      <Toaster
        position="bottom-right"
        theme={theme}
        toastOptions={{
          style:
            theme === 'dark'
              ? {
                  background: '#18181b',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#f4f4f5',
                }
              : {
                  background: '#ffffff',
                  border: '1px solid #e4e4e7',
                  color: '#18181b',
                },
        }}
      />
      <Navbar />
      <main className="flex-1 min-h-0 overflow-y-auto">
        {user ? <AppRoutes /> : <AuthRoutes />}
      </main>
    </div>
  );
};

export default App;
