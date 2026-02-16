import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../store/auth-context';
import './IncompleteProfile.css';

function IncompleteProfile() {
  const authCtx = useContext(AuthContext);
  const navigate = useNavigate();
  const [needsVerification, setNeedsVerification] = useState(false);

  useEffect(() => {
    const checkEmail = async () => {
      const result = await authCtx.getCurrentProfileData();
      if (result.success && !result.userData?.emailVerified) {
        setNeedsVerification(true);
      }
    };
    checkEmail();
  }, [authCtx]);

  const handleResend = async () => {
    const result = await authCtx.resendVerificationEmail();
    if (result.success) alert('Verification email sent! Check your inbox.');
  };

  if (!authCtx.isLoggedIn) {
    navigate('/login');
    return null;
  }

  return (
    <div className="incomplete-profile">
      <div className="banner">
        <h1>Welcome to Expense Tracker!</h1>
        
        {needsVerification ? (
          <div className="status-box">
            <p>⚠️ Please verify your email address first</p>
            <button onClick={handleResend} className="resend-btn">
              Resend Verification Email
            </button>
          </div>
        ) : (
          <div className="status-box">
            <p>Your profile is incomplete.</p>
            <Link to="/profile/complete" className="complete-link">
              Complete now →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default IncompleteProfile;