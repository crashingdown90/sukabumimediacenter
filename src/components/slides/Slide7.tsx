import React from 'react';
import styles from './Slide7.module.css';

export default function Slide7() {
  return (
    <div className={`${styles.slideContainer} grid-bg`}>
      <div className={styles.badge}>
        <div className={styles.badgeDot}></div>
        KAJIAN TAKTIS & RESOLUSI DINAMIKA PUBLIK
      </div>
      
      <div className={styles.titleWrapper}>
        <h1 className={styles.title}>
          Strategi Komunikasi
        </h1>
      </div>
      
      <div className={styles.divider}>
        <div className={styles.dividerLine}></div>
        <div className={styles.dividerDot}></div>
        <div className={styles.dividerDotSmall}></div>
      </div>
      
      <p className={styles.description}>
        Transisi pembahasan menuju kerangka kerja operasional dalam mengelola
        manajemen reputasi, advokasi kebijakan strategis pimpinan, serta proteksi
        narasi institusional Pemerintah Kota Sukabumi.
      </p>
    </div>
  );
}
