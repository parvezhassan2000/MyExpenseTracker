import { useState, useEffect } from "react";
import AuthContext from "./auth-context";

function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedEmail = localStorage.getItem('email');
    if (storedToken) {
      setToken(storedToken);
      setEmail(storedEmail);
    }
  }, []);

  const isLoggedIn = !!token;

  async function signupHandler(email, password) {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyASUQKY0hpH3Tp-GMyT3Ud-IKMoVZDG3G0`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, returnSecureToken: true })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error.message || 'Signup failed');

      setToken(data.idToken);
      setEmail(data.email);
      localStorage.setItem('token', data.idToken);
      localStorage.setItem('email', data.email);
      await sendEmailVerification(data.idToken);

      return { success: true, message: 'Signup successful!' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function loginHandler(email, password) {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyASUQKY0hpH3Tp-GMyT3Ud-IKMoVZDG3G0`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, returnSecureToken: true })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error.message || 'Login failed');

      setToken(data.idToken);
      setEmail(data.email);
      localStorage.setItem('token', data.idToken);
      localStorage.setItem('email', data.email);

      const result = await getCurrentProfileData();
      const user = result.userData;
      
      if (user && !user.emailVerified) {
        return { 
          success: false, 
          requiresVerification: true,
          message: 'Please verify your email address before logging in.'
        };
      }

      return { 
        success: true,
        profileComplete: result.profileComplete
      };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function sendEmailVerification(idToken) {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=AIzaSyASUQKY0hpH3Tp-GMyT3Ud-IKMoVZDG3G0`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestType: "VERIFY_EMAIL", idToken })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'Failed to send verification email');

      return { success: true, message: 'Verification email sent!' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function getCurrentProfileData() {
    if (!token) return { success: false, message: 'No token available' };

    const url = `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyASUQKY0hpH3Tp-GMyT3Ud-IKMoVZDG3G0`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: token })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'Failed to get profile');

      const user = data.users[0];
      const profileComplete = user.displayName && user.photoUrl;
      
      return {
        success: true,
        profileComplete: !!profileComplete,
        userData: user,
        profileData: {
          fullName: user.displayName || '',
          profilePhotoUrl: user.photoUrl || ''
        }
      };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function updateUserProfile(userData) {
    if (!token) throw new Error('No authentication token available');

    const url = `https://identitytoolkit.googleapis.com/v1/accounts:update?key=AIzaSyASUQKY0hpH3Tp-GMyT3Ud-IKMoVZDG3G0`;

    try {
      const requestBody = {
        idToken: token,
        displayName: userData.fullName,
        photoUrl: userData.profilePhotoUrl,
        returnSecureToken: true
      };

      Object.keys(requestBody).forEach(key => {
        if (requestBody[key] === undefined || requestBody[key] === null) {
          delete requestBody[key];
        }
      });

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      const responseData = await response.json();
      if (!response.ok) throw new Error(responseData.error?.message || 'Failed to update profile');

      if (responseData.email) {
        setEmail(responseData.email);
        localStorage.setItem('email', responseData.email);
      }

      return {
        success: true,
        message: 'Profile updated successfully!',
        profileComplete: !!responseData.displayName && !!responseData.photoUrl
      };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function sendPasswordResetEmail(email) {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=AIzaSyASUQKY0hpH3Tp-GMyT3Ud-IKMoVZDG3G0`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestType: "PASSWORD_RESET", email })
      });

      const data = await response.json();
      if (!response.ok) {
        const msg = data.error?.message;
        if (msg === 'EMAIL_NOT_FOUND') throw new Error('No account found with this email');
        if (msg === 'INVALID_EMAIL') throw new Error('Please enter a valid email address');
        throw new Error(msg || 'Failed to send reset email');
      }

      return { success: true, message: 'Password reset link sent!' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async function resendVerificationEmail() {
    if (!token) return { success: false, message: 'Not logged in' };
    return await sendEmailVerification(token);
  }

  function logoutHandler() {
    setToken(null);
    setEmail('');
    localStorage.removeItem('token');
    localStorage.removeItem('email');
  }

  const contextValue = {
    token,
    email,
    isLoggedIn,
    signup: signupHandler,
    login: loginHandler,
    logout: logoutHandler,
    updateUserProfile,
    getCurrentProfileData,
    resendVerificationEmail,
    sendPasswordResetEmail
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;