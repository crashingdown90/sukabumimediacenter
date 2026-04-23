import React from 'react';
import styles from './Slide5.module.css';

export default function Slide5() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>PANDUAN PENANGANAN KRISIS INFORMASI</span>
        <h2 className={styles.title}>Protokol Penanganan Krisis Komunikasi</h2>
        <p className={styles.subtitle}>
          Langkah-langkah terpadu Pemerintah Daerah untuk meredam kepanikan atau keresahan warga akibat kejadian tidak terduga maupun penyebaran berita bohong (hoaks) yang tidak dapat dipertanggungjawabkan.
        </p>
      </div>
      
      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <h3 className={styles.stepBadge}>TAHAP 1 - DETEKSI AWAL</h3>
          <h4 className={styles.cardTitle}>Pemantauan Cepat Isu Publik</h4>
          <p className={styles.cardDesc}>
            Tim Media Center segera memantau dan mengenali keluhan atau isu yang sedang ramai dibicarakan masyarakat sebelum isu tersebut membesar dan mengganggu ketertiban.
          </p>
          <div className={styles.bgIconWrapper}>
             <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={styles.bgIcon}>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
             </svg>
          </div>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <h3 className={styles.stepBadge}>TAHAP 2 - KOORDINASI DINAS</h3>
          <h4 className={styles.cardTitle}>Penyelarasan Fakta & Data</h4>
          <p className={styles.cardDesc}>
            Memastikan kebenaran informasi dengan dinas atau instansi terkait agar pemerintah dapat memberikan satu jawaban yang pasti, akurat, dan dapat dipertanggungjawabkan.
          </p>
          <div className={styles.bgIconWrapper}>
             <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={styles.bgIcon}>
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
             </svg>
          </div>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <h3 className={styles.stepBadge}>TAHAP 3 - TINDAKAN CEPAT</h3>
          <h4 className={styles.cardTitle}>Penyampaian Penjelasan Resmi</h4>
          <p className={styles.cardDesc}>
            Pemerintah segera menerbitkan siaran pers, hak jawab, atau klarifikasi resmi melalui semua saluran media untuk meluruskan informasi kepada publik.
          </p>
          <div className={styles.bgIconWrapper}>
             <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={styles.bgIcon}>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <path d="M22 4L12 14.01l-3-3" />
             </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
