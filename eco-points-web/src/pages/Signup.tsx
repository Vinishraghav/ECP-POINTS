import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../firebase/firebaseConfig';
import styles from './Signup.module.scss';
import { FaCheckCircle, FaEnvelope, FaSpinner } from 'react-icons/fa';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [emailForVerification, setEmailForVerification] = useState('');
  const { signup, sendVerificationEmail } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (verificationSent) {
      // Check verification status when verificationSent is true
      const checkVerification = async () => {
        try {
          await auth.currentUser?.reload();
          if (auth.currentUser?.emailVerified) {
            navigate('/dashboard');
          }
        } catch (error) {
          console.error('Error checking verification status:', error);
        }
      };

      // Check immediately and then every 2 seconds
      checkVerification();
      const interval = setInterval(checkVerification, 2000);
      
      return () => clearInterval(interval);
    }
  }, [verificationSent, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    try {
      setError('');
      setLoading(true);
      const { user, emailSent } = await signup(email, password);
      setEmailForVerification(user.email || '');
      setVerificationSent(emailSent);
    } catch (err: any) {
      setError(err.message || 'Failed to create an account');
      console.error(err);
      setLoading(false);
    }
  }
  
  async function handleResendVerification() {
    try {
      setError('');
      setLoading(true);
      await sendVerificationEmail();
      setVerificationSent(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send verification email');
    } finally {
      setLoading(false);
    }
  }

  if (verificationSent) {
    return (
      <div className={styles.verificationContainer}>
        <div className={styles.verificationContent}>
          <div className={styles.verificationIcon}>
            <FaEnvelope size={64} color="#10B981" />
          </div>
          <h2 className={styles.verificationTitle}>Verify Your Email</h2>
          <p className={styles.verificationText}>
            We've sent a verification email to <strong>{emailForVerification}</strong>.
            Please check your inbox and click the verification link to activate your account.
          </p>
          
          <div className={styles.verificationNote}>
            <FaCheckCircle className={styles.checkIcon} />
            <span>Email sent successfully!</span>
          </div>
          
          <p className={styles.verificationHelp}>
            Didn't receive the email? Check your spam folder or
            <button 
              onClick={handleResendVerification} 
              disabled={loading}
              className={styles.resendButton}
            >
              {loading ? (
                <>
                  <FaSpinner className={styles.spinner} /> Sending...
                </>
              ) : (
                'Resend verification email'
              )}
            </button>
          </p>
          
          <Link to="/login" className={styles.backToLogin}>
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.signupContainer}>
      <div className={styles.signupContent}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Create your account
          </h2>
          <p className={styles.subtitle}>
            Or{' '}
            <Link to="/login">
              sign in to your existing account
            </Link>
          </p>
        </div>
        
        {error && (
          <div className={styles.error} role="alert">
            {error}
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="email-address" className={styles.label}>
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={styles.input}
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              className={styles.input}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="confirm-password" className={styles.label}>
              Confirm Password
            </label>
            <input
              id="confirm-password"
              name="confirm-password"
              type="password"
              autoComplete="new-password"
              required
              className={styles.input}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <button
              type="submit"
              disabled={loading}
              className={styles.button}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </div>

          <div className={styles.loginLink}>
            Already have an account?{' '}
            <Link to="/login">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
