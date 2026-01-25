export const getName=(AllUsers, currentUser)=>{
    if (!AllUsers || !Array.isArray(AllUsers) || AllUsers.length === 0) {
      return '';
    }
    
    if (!currentUser || !currentUser.Data || !currentUser.Data._id) {
      return AllUsers[0]?.name || '';
    }
    
    const otherUser = AllUsers.filter((value) => value._id !== currentUser.Data._id);
    
    return otherUser[0]?.name || AllUsers[0]?.name || '';
  }


 export const getProfileFull=(AllUsers, currentUser)=>{
    if (!AllUsers || !Array.isArray(AllUsers) || AllUsers.length === 0) {
      return null;
    }
    
    if (!currentUser || !currentUser.Data || !currentUser.Data._id) {
      return AllUsers[0] || null;
    }
    
    const otherUser = AllUsers.filter((value) => value._id !== currentUser.Data._id);
    
    return otherUser[0] || AllUsers[0] || null;
  }