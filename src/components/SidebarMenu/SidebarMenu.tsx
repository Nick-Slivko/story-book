import React, { useState } from 'react';
import styles from './SidebarMenu.module.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  onClick?: () => void;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
  width?: string;
}

const SidebarMenu: React.FC<SidebarMenuProps> = ({
  items,
  isOpen,
  onClose,
  width = '300px',
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const handleItemClick = (item: MenuItem) => {
    if (item.children && item.children.length > 0) {
      toggleExpand(item.id);
    } else if (item.onClick) {
      item.onClick();
      if (!item.children) {
        onClose();
      }
    }
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => (
    <div key={item.id} className={styles.menuItemWrapper}>
      <button
        className={`${styles.menuItem} ${
          expandedItems.has(item.id) ? styles.expanded : ''
        }`}
        onClick={() => handleItemClick(item)}
        style={{ paddingLeft: `${level * 1.5 + 1}rem` }}
      >
        {item.icon && <span className={styles.icon}>{item.icon}</span>}
        <span className={styles.label}>{item.label}</span>
        {item.children && item.children.length > 0 && (
          <span className={styles.chevron}>
            {expandedItems.has(item.id) ? '▼' : '▶'}
          </span>
        )}
      </button>
      {item.children && item.children.length > 0 && expandedItems.has(item.id) && (
        <div className={styles.submenu}>
          {item.children.map((child) => renderMenuItem(child, level + 1))}
        </div>
      )}
    </div>
  );

  return (
    <>
      {isOpen && (
        <div className={styles.overlay} onClick={onClose} />
      )}
      <nav
        className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}
        style={{ width }}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Menu</h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <div className={styles.menuContainer}>
          {items.map((item) => renderMenuItem(item))}
        </div>
      </nav>
    </>
  );
};

SidebarMenu.displayName = 'SidebarMenu';

export default SidebarMenu;
