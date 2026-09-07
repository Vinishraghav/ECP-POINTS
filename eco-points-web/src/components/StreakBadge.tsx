import React from 'react';
import { formatStreak } from '../utils/streakUtils';

interface StreakBadgeProps {
  streak: number;
  isLoading?: boolean;
}

const StreakBadge: React.FC<StreakBadgeProps> = ({ streak, isLoading = false }) => {
  if (isLoading) {
    return (
      <div style={{ ...styles.container, ...styles.loading }}>
        <span style={styles.text}>Loading...</span>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <span style={styles.text}>{formatStreak(streak)}</span>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#FFD700',
    padding: '8px 16px',
    borderRadius: '20px',
    display: 'inline-flex',
    alignItems: 'center',
    boxShadow: '0 2px 3px rgba(0, 0, 0, 0.2)',
    marginLeft: '10px',
  },
  text: {
    color: '#8B4513',
    fontWeight: 'bold',
    fontSize: '16px',
    marginLeft: '4px',
  },
  loading: {
    backgroundColor: '#E0E0E0',
  },
};

export default StreakBadge;
