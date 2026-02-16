import { createContext } from "react";

const AuthContext = createContext({
  token: null,
  email: '',
  isLoggedIn: false,
  signup: async () => {},
  login: async () => {},
  logout: () => {},
  updateUserProfile: async () => {},
  getCurrentProfileData: async () => {},
  resendVerificationEmail: async () => {},
  sendPasswordResetEmail: async () => {}
});

export default AuthContext;