import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './TouristIDCard.module.css';

export default function TouristIDCard({ tourist, onEditProfile }) {
  const { t } = useTranslation();

  return (
    <div className={styles.card}>
      <div
        className={styles.avatarSection}
        style={{ cursor: 'pointer' }}
        onClick={onEditProfile}
        title={t('editProfile', 'Click to edit profile')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onEditProfile();
          }
        }}
      >
        <img
          className={styles.avatar}
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(tourist.name)}&background=6332f6&color=fff&size=80`}
          alt={t('avatarAlt', 'Avatar')}
        />
      </div>
      <div className={styles.header}>
        <div>{t('digitalTouristID')}</div>
        <div className={styles.status}>
          <span role="img" aria-label={t('active')}>✅</span> {t('active')}
        </div>
      </div>
      <div className={styles.row}>
        <strong>{t('name')}:</strong> {tourist.name}
      </div>
      <div className={styles.row}>
        <strong>{t('id')}:</strong> {tourist.id}
      </div>
      <div className={styles.row}>
        <strong>{t('validUntil')}:</strong> {tourist.validUntil}
      </div>
    </div>
  );
}
