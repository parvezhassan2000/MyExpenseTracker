import { useContext, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../../store/auth-context';

export default function ProtectedRoute({ children, requireComplete }) {
  const authCtx = useContext(AuthContext);
  const [checking, setChecking] = useState(true);
  const [profileComplete, setProfileComplete] = useState(false);

  useEffect(() => {
    const checkProfile = async () => {
      if (!authCtx.isLoggedIn) {
        setChecking(false);
        return;
      }

      const result = await authCtx.getCurrentProfileData();
      if (result.success) {
        setProfileComplete(result.profileComplete);
      }
      setChecking(false);
    };

    checkProfile();
  }, [authCtx]);

  if (checking) return <div style={{padding: '40px', textAlign: 'center'}}>Loading...</div>;
  
  if (!authCtx.isLoggedIn) return <Navigate to="/login" replace />;
  
  if (requireComplete && !profileComplete) {
    return <Navigate to="/profile/incomplete" replace />;
  }

  return children;
}