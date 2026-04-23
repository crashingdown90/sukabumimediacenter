import React from 'react';
import { Newspaper, Radio, Smartphone, Users } from 'lucide-react';
import styles from './Slide17.module.css';

export default function Slide17() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <div className={styles.line}></div>
          <span className={styles.badgeText}>KERJA SAMA DAN HUBUNGAN DENGAN MEDIA MASSA</span>
        </div>
        
        <h2 className={styles.title}>Kemitraan dengan Media Massa</h2>
        
        <p className={styles.subtitle}>
          Pemerintah Kota berkomitmen pada Keterbukaan Informasi Publik dengan menjalin kerja sama yang baik bersama rekan-rekan media massa. Sinergi ini bertujuan memastikan setiap program dan kebijakan pemerintah tersampaikan ke seluruh lapisan masyarakat secara akurat dan tepercaya.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={`${styles.card} ${styles.cardGreen}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconGreen}`}>
              <Newspaper size={24} className={styles.iconColorGreen} />
            </div>
            <h3 className={styles.cardTitle}>Media Cetak & Konvensional</h3>
          </div>
          <p className={styles.cardDesc}>
            Kerja sama publikasi berita dan laporan resmi pemerintah yang ditujukan khusus untuk instansi formal, korporasi, serta pemangku kepentingan terkait.
          </p>
        </div>

        {/* Card 2 */}
        <div className={`${styles.card} ${styles.cardBlue}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconBlue}`}>
              <Radio size={24} className={styles.iconColorBlue} />
            </div>
            <h3 className={styles.cardTitle}>Televisi & Radio</h3>
          </div>
          <p className={styles.cardDesc}>
            Memanfaatkan lembaga penyiaran publik untuk menyebarkan program prioritas pemerintah, imbauan penting, serta menjadi ruang dengar aspirasi warga.
          </p>
        </div>

        {/* Card 3 */}
        <div className={`${styles.card} ${styles.cardYellow}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconYellow}`}>
              <Smartphone size={24} className={styles.iconColorYellow} />
            </div>
            <h3 className={styles.cardTitle}>Media Online (Siber)</h3>
          </div>
          <p className={styles.cardDesc}>
            Berkolaborasi dengan portal berita online untuk mempercepat penyebaran informasi terkait kinerja pemerintah secara luas dan seketika (real-time).
          </p>
        </div>

        {/* Card 4 */}
        <div className={`${styles.card} ${styles.cardPurple}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconPurple}`}>
              <Users size={24} className={styles.iconColorPurple} />
            </div>
            <h3 className={styles.cardTitle}>Tokoh Masyarakat & Warga Jurnalis</h3>
          </div>
          <p className={styles.cardDesc}>
            Melibatkan tokoh masyarakat dan pemengaruh opini (influencer) lokal untuk menyosialisasikan program pemerintah dengan pendekatan yang lebih ramah dan membumi.
          </p>
        </div>
      </div>
    </div>
  );
}
