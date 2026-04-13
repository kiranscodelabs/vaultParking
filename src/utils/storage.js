export const getStoredUser = () => {
  try {
    const user = localStorage.getItem('user');
    // Logic: Only parse if the string exists and is valid JSON
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Storage parse error", error);
    return null;
  }
};

export const clearUserSession = () => {
  // Syntax: Targeted removal is better than localStorage.clear()
  localStorage.removeItem('user');
  localStorage.removeItem('auth_token');
};