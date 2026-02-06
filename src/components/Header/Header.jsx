import styles from "./Header.module.css";
import React from 'react';

function Header() {
 const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

    return (
      <>
       <div className={styles.boxHeader}>
        <div className={styles.contHeader}>
        <div className={styles.logoHeader}>
            <img src="./img/oksei.svg" alt="logo" loading="lazy"/>
        </div>

        <div className={styles.searchHeader}>
            <p className={styles.searchTxtHeader}>Поиск</p>
        </div>
        <button onClick={handleLogout} className={styles.logoutButton}>
        Выйти
      </button>
        </div>
       </div>
      </>
    )
  }
  
  export default Header