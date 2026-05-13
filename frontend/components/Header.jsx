'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.scss';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.logo}>
          <h1>✈️ Travel Assistant</h1>
          <p className={styles.tagline}>AI-Powered Trip Planning</p>
        </div>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.active : ''}`}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
          <Link href="/supervisor" className={styles.navLink}>
            Supervisor Mode
          </Link>
          <Link href="/manual" className={styles.navLink}>
            Manual Mode
          </Link>
          <Link href="/docs" className={styles.navLink}>
            Documentation
          </Link>
        </nav>

        <button
          className={styles.menuToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}
