import React from 'react';
import styles from './Slide1.module.css';

export default function Slide1() {
  return (
    <div className={`${styles.slideContainer} grid-bg`}>
      <div className={styles.badge}>
        <div className={styles.badgeDot}></div>
        ORKESTRASI KOMUNIKASI PUBLIK DAN CITRA INSTITUSIONAL
      </div>
      
      <div className={styles.titleWrapper}>
        <h1 className={styles.title}>
          Transformasi<br />
          Komunikasi Publik
        </h1>
        <h2 className={styles.subtitle}>
          Pemerintah Kota Sukabumi
        </h2>
      </div>
      
      <div className={styles.divider}>
        <div className={styles.dividerLine}></div>
        <div className={styles.dividerDot}></div>
        <div className={styles.dividerDotSmall}></div>
      </div>
      
      <p className={styles.description}>
        Penyelenggaraan pusat informasi terpadu sebagai kanal resmi pemerintah
        daerah dalam mendistribusikan kebijakan, program kerja, dan narasi strategis
        kepada masyarakat melalui berbagai platform media.
      </p>

      <div className={styles.watermark}>
        Gov. Consultant | Drefan Mardiawan & Aria Himawan
      </div>
    </div>
  );
}
