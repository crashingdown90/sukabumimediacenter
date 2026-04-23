import React from 'react';
import { Users, Target, Activity, Share2 } from 'lucide-react';
import styles from './Slide18.module.css';

export default function Slide18() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <div className={styles.line}></div>
          <span className={styles.badgeText}>PENYEBARLUASAN INFORMASI HINGGA TINGKAT AKAR RUMPUT</span>
        </div>
        
        <h2 className={styles.title}>Kolaborasi dengan Pengelola Informasi & Tokoh Lokal</h2>
        
        <p className={styles.subtitle}>
          Penyebaran informasi tidak cukup hanya melalui jalur resmi. Melibatkan tokoh masyarakat (Influencer/KOL) dan akun informasi daerah sangat penting untuk mempercepat penyampaian pesan. Kolaborasi ini bertujuan untuk menghilangkan jarak birokrasi dan menciptakan komunikasi dua arah yang hangat dengan warga.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderPurple}`}></div>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.bgPurple}`}>
              <Users size={20} className={styles.iconPurple} />
            </div>
            <h3 className={styles.cardTitle}>Akun Informasi Daerah (City Info)</h3>
          </div>
          <p className={styles.cardDesc}>
            Bekerja sama dengan akun media sosial lokal yang menjadi pusat informasi warga untuk memantau dan merespons isu-isu keseharian secara langsung (real-time).
          </p>
          <div className={styles.parametricBox}>
            <span className={styles.parametricLabel}>FOKUS PENGUKURAN:</span>
            <div className={styles.parametricContent}>
              <span className={styles.parametricKey}>Fokus Advokasi</span>
              <strong className={styles.parametricValue}>Pelayanan Publik Sehari-hari</strong>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderOrange}`}></div>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.bgOrange}`}>
              <Target size={20} className={styles.iconOrange} />
            </div>
            <h3 className={styles.cardTitle}>Pelibatan Tokoh Publik (Influencer / KOL)</h3>
          </div>
          <p className={styles.cardDesc}>
            Menggandeng tokoh digital lokal sebagai duta untuk menyampaikan program dan pencapaian pemerintah kota dengan gaya bahasa yang lebih santai dan membumi (relatable).
          </p>
          <div className={styles.parametricBox}>
            <span className={styles.parametricLabel}>FOKUS PENGUKURAN:</span>
            <div className={styles.parametricContent}>
              <span className={styles.parametricKey}>Sasaran Komunikasi</span>
              <strong className={styles.parametricValue}>Generasi Milenial & Gen-Z</strong>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderGreen}`}></div>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.bgGreen}`}>
              <Activity size={20} className={styles.iconGreen} />
            </div>
            <h3 className={styles.cardTitle}>Partisipasi Jurnalisme Warga Lokal</h3>
          </div>
          <p className={styles.cardDesc}>
            Memanfaatkan laporan dan inisiatif dari warga lokal (netizen) sebagai sumber informasi cepat dari lapangan, guna membantu pemerintah merespons situasi darurat dengan segera.
          </p>
          <div className={styles.parametricBox}>
            <span className={styles.parametricLabel}>FOKUS PENGUKURAN:</span>
            <div className={styles.parametricContent}>
              <span className={styles.parametricKey}>Model Pelaporan</span>
              <strong className={styles.parametricValue}>Kumpulan Aduan Warga</strong>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderBlue}`}></div>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.bgBlue}`}>
              <Share2 size={20} className={styles.iconBlue} />
            </div>
            <h3 className={styles.cardTitle}>Kolaborasi Pengecekan Fakta (Fact-Checking)</h3>
          </div>
          <p className={styles.cardDesc}>
            Memberikan pelatihan berkala kepada komunitas pengelola informasi lokal terkait cara memverifikasi data dan berita agar bersama-sama dapat menangkal penyebaran hoaks.
          </p>
          <div className={styles.parametricBox}>
            <span className={styles.parametricLabel}>FOKUS PENGUKURAN:</span>
            <div className={styles.parametricContent}>
              <span className={styles.parametricKey}>Tujuan Utama</span>
              <strong className={styles.parametricValue}>Menekan Penyebaran Hoaks</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
