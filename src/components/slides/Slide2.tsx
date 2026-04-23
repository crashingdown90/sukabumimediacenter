import React from 'react';
import { Globe, FileText, Shield, Zap } from 'lucide-react';
import styles from './Slide2.module.css';

export default function Slide2() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <div className={styles.line}></div>
          <span className={styles.badgeText}>MANDAT KONSTITUSIONAL TATA KELOLA KOMUNIKASI OTORITATIF</span>
        </div>
        
        <h2 className={styles.title}>
          Landasan Regulasi & Transformasi<br />
          Keterbukaan Informasi Publik
        </h2>
        
        <div className={styles.titleDivider}></div>
      </div>
      
      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconGreen}`}>
              <Globe size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>UU No. 14 Tahun 2008 (KIP):</h3>
          </div>
          <p className={styles.cardDesc}>
            Jaminan hukum atas hak dasar masyarakat dalam memperoleh informasi publik secara transparan, serta kewajiban Pemerintah Kota Sukabumi untuk memberikan akses informasi yang akuntabel.
          </p>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconYellow}`}>
              <FileText size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Permendagri No. 3 Tahun 2017:</h3>
          </div>
          <p className={styles.cardDesc}>
            Pedoman operasional pembentukan dan tata kelola Pejabat Pengelola Informasi dan Dokumentasi (PPID) guna memastikan standarisasi pelayanan informasi daerah.
          </p>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconPurple}`}>
              <Shield size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Perpres No. 82 Tahun 2023:</h3>
          </div>
          <p className={styles.cardDesc}>
            Akselerasi Transformasi Digital dan Keterpaduan Layanan Digital Nasional yang mewajibkan peleburan portal-portal birokrasi menjadi satu ekosistem (GovTech) terpadu bagi masyarakat.
          </p>
        </div>

        {/* Card 4 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconBlue}`}>
              <Zap size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Inpres No. 9 Tahun 2015:</h3>
          </div>
          <p className={styles.cardDesc}>
            Instruksi Presiden tentang Pengelolaan Komunikasi Publik yang mengamanatkan sinergi seluruh instansi pemerintah dalam diseminasi narasi tunggal kebijakan dan mitigasi krisis disinformasi.
          </p>
        </div>
      </div>
    </div>
  );
}
