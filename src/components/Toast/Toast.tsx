import React, { useEffect, useState } from 'react';
import styles from './Toast.module.css';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  id?: string;
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
  showClose?: boolean;
}

const Toast: React.FC<ToastProps> = ({
  id = Math.random().toString(36).substr(2, 9),
  message,
  type = 'info',
  duration = 5000,
  onClose,
  showClose = false,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration && duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      default:
        return '•';
    }
  };

  return (
    <div
      className={`${styles.toast} ${styles[type]} ${
        isVisible ? styles.visible : styles.hidden
      }`}
      role="alert"
      data-testid={`toast-${id}`}
    >
      <span className={styles.icon}>{getIcon()}</span>
      <span className={styles.message}>{message}</span>
      {showClose && (
        <button
          className={styles.closeButton}
          onClick={handleClose}
          aria-label="Close toast"
        >
          ✕
        </button>
      )}
    </div>
  );
};

Toast.displayName = 'Toast';

export default Toast;
