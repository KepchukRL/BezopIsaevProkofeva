import React, { useState, useEffect } from 'react';
import { useAuth } from '/src/context/AuthContext';
import styles from "./Profile.module.css";

function Profile() {
  const [city, setCity] = useState('Оренбург');
  const [birthDate, setBirthDate] = useState('19.11.1905');
  const [isEditingCity, setIsEditingCity] = useState(false);
  const [isEditingBirthDate, setIsEditingBirthDate] = useState(false);
  const [tempCity, setTempCity] = useState(city);
  const [tempBirthDate, setTempBirthDate] = useState(birthDate);
  
  const { userRole, logout } = useAuth();

  const handleCitySave = () => {
    setCity(tempCity);
    setIsEditingCity(false);
  };

  const handleCityCancel = () => {
    setTempCity(city);
    setIsEditingCity(false);
  };

  const handleBirthDateSave = () => {
    setBirthDate(tempBirthDate);
    setIsEditingBirthDate(false);
  };

  const handleBirthDateCancel = () => {
    setTempBirthDate(birthDate);
    setIsEditingBirthDate(false);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Вы уверены, что хотите удалить аккаунт?')) {
      logout();
      window.location.href = '/login';
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <>
      <div className={styles.boxProfile}>
        <div className={styles.contProfile}>
          <div className={styles.osnProfile}>
            <img src="./img/prof.png" alt="profile" />
            <div className={styles.osnInfoProfile}>
              <p className={styles.nameProfile}>Валерия Прокофьева</p>
              
              <p className={styles.dateProfile}>
                День рождения: 
                {isEditingBirthDate && userRole === 'owner' ? (
                  <div className={styles.editField}>
                    <input
                      type="text"
                      value={tempBirthDate}
                      onChange={(e) => setTempBirthDate(e.target.value)}
                      className={styles.editInput}
                      placeholder="дд.мм.гггг"
                    />
                    <button 
                      onClick={handleBirthDateSave}
                      className={styles.saveButton}
                    >
                      ✓
                    </button>
                    <button 
                      onClick={handleBirthDateCancel}
                      className={styles.cancelButton}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <span
                    onClick={() => userRole === 'owner' && setIsEditingBirthDate(true)}
                    className={userRole === 'owner' ? styles.editableText : ''}
                  >
                    {birthDate}
                  </span>
                )}
              </p>
              
              <div className={styles.infoProfile}>
                <div className={styles.locate}>
                  <img src="./img/locate.svg" alt="locate" />
                  {isEditingCity && userRole === 'owner' ? (
                    <div className={styles.editField}>
                      <input
                        type="text"
                        value={tempCity}
                        onChange={(e) => setTempCity(e.target.value)}
                        className={styles.editInput}
                      />
                      <button 
                        onClick={handleCitySave}
                        className={styles.saveButton}
                      >
                        ✓
                      </button>
                      <button 
                        onClick={handleCityCancel}
                        className={styles.cancelButton}
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <p 
                      className={`${styles.locateTxt} ${userRole === 'owner' ? styles.editableText : ''}`}
                      onClick={() => userRole === 'owner' && setIsEditingCity(true)}
                    >
                      {city}
                    </p>
                  )}
                </div>
                
                <div className={styles.podr}>
                  <img src="./img/info.svg" alt="info" />
                  <p className={styles.infoTxt}>Подробнее</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.butProfile}>
          <div className={styles.butred}>
            <p className={styles.redactTxt}>Редактировать профиль</p>
          </div>
          <div className={styles.but}>
            <p className={styles.etcTxt}>Ещё</p>
          </div>
        </div>

        <div className={`${styles.roleBadge} ${
          userRole === 'admin' ? styles.adminBadge : 
          userRole === 'owner' ? styles.ownerBadge : 
          styles.guestBadge
        }`}>
          {userRole === 'admin' ? 'Админ' : 
           userRole === 'owner' ? 'Владелец' : 'Гость'}
        </div>

        {userRole === 'admin' && (
          <div className={styles.adminControls}>
            <button 
              onClick={handleDeleteAccount}
              className={styles.deleteButton}
            >
              Удалить аккаунт
            </button>
          </div>
        )}

       
      </div>
    </>
  )
}

export default Profile;