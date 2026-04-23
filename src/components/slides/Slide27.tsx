import React from 'react';
import { Search, Zap, CheckCircle } from 'lucide-react';
import styles from './Slide27.module.css';

export default function Slide27() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <div className={styles.line}></div>
          <span className={styles.badgeText}>SIMULASI STUDI KASUS: PIPA PDAM BOCOR DI JALAN UTAMA</span>
        </div>
        <h2 className={styles.title}>Bagaimana Media Center Bekerja?</h2>
        <p className={styles.subtitle}>
          Mari kita lihat bagaimana alur koordinasi Media Center dalam menangani sebuah keluhan warga yang viral di TikTok, mulai dari deteksi hingga penyelesaian masalah.
        </p>
      </div>

      <div className={styles.timelineContainer}>
        {/* Step 1 */}
        <div className={styles.step}>
          <div className={styles.iconContainer} style={{ borderColor: '#ef4444' }}>
            <Search size={32} className={styles.iconRed} />
          </div>
          <div className={styles.card}>
            <div className={`${styles.cardTopBorder} ${styles.borderRed}`}></div>
            <span className={`${styles.stepLabel} ${styles.textRed}`}>LANGKAH 1: DETEKSI CEPAT</span>
            <h3 className={styles.cardTitle}>Sistem Intelijen Bekerja</h3>
            <p className={styles.cardDesc}>
              Media Center mendeteksi adanya lonjakan kata kunci "Bocor", "Macet", dan "PDAM" di sebuah video TikTok warga. Sentimen mulai berubah menjadi negatif.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className={styles.step}>
          <div className={styles.iconContainer} style={{ borderColor: '#f59e0b' }}>
            <Zap size={32} className={styles.iconYellow} />
          </div>
          <div className={styles.card}>
            <div className={`${styles.cardTopBorder} ${styles.borderYellow}`}></div>
            <span className={`${styles.stepLabel} ${styles.textYellow}`}>LANGKAH 2: TINDAKAN (SLA)</span>
            <h3 className={styles.cardTitle}>Koordinasi & Eksekusi</h3>
            <p className={styles.cardDesc}>
              Admin langsung berkoordinasi dengan Tim PDAM. Sesuai Golden Time (SLA &lt; 2 Jam), petugas tiba di lokasi. Admin membalas komentar warga bahwa tim sedang dalam perjalanan.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className={styles.step}>
          <div className={styles.iconContainer} style={{ borderColor: '#10b981' }}>
            <CheckCircle size={32} className={styles.iconGreen} />
          </div>
          <div className={styles.card}>
            <div className={`${styles.cardTopBorder} ${styles.borderGreen}`}></div>
            <span className={`${styles.stepLabel} ${styles.textGreen}`}>LANGKAH 3: KLARIFIKASI</span>
            <h3 className={styles.cardTitle}>Strategi Konten Penutup</h3>
            <p className={styles.cardDesc}>
              Setelah perbaikan selesai, Media Center membuat video Reels & TikTok proses perbaikan pipa sebagai bukti nyata bahwa pemerintah bekerja cepat dan solutif.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
