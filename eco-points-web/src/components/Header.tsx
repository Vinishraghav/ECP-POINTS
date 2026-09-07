import { Link, useLocation } from 'react-router-dom';
import { FaLeaf } from 'react-icons/fa';
import styles from '../App.module.scss';

const Header = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <Link to="/" className={styles.logo}>
          <FaLeaf className={styles.logoIcon} />
          <span>EcoPoints</span>
        </Link>
        
        <nav className={styles.nav}>
          <Link 
            to="/dashboard" 
            className={`${styles.navLink} ${isActive('/dashboard') ? styles.active : ''}`}
          >
            Dashboard
          </Link>
          <Link 
            to="/leaderboard" 
            className={`${styles.navLink} ${isActive('/leaderboard') ? styles.active : ''}`}
          >
            Leaderboard
          </Link>
          <Link 
            to="/about" 
            className={`${styles.navLink} ${isActive('/about') ? styles.active : ''}`}
          >
            About
          </Link>
        </nav>
        
        <div className={styles.authButtons}>
          <Link 
            to="/login" 
            className={styles.loginButton}
          >
            Log In
          </Link>
          <Link 
            to="/signup" 
            className={styles.signupButton}
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
