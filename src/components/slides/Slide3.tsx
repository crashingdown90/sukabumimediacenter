import React from 'react';
import { AlertTriangle, Users, Clock, Zap } from 'lucide-react';
import styles from './Slide3.module.css';

export default function Slide3() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <div className={styles.line}></div>
          <span className={styles.badgeText}>DINAMIKA INFORMASI DIGITAL MASA KINI</span>
        </div>
        
        <h2 className={styles.title}>Tantangan Komunikasi Publik</h2>
      </div>
      
      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={`${styles.card} ${styles.cardRed}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconRed}`}>
              <AlertTriangle size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Penyebaran Berita Bohong (Hoaks):</h3>
          </div>
          <div className={styles.cardContent}>
            <div className={`${styles.indicator} ${styles.indicatorRed}`}></div>
            <p className={styles.cardDesc}>
              Banyaknya berita palsu di media sosial yang bisa merusak nama baik instansi pemerintah dan memicu keresahan di tengah masyarakat.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className={`${styles.card} ${styles.cardPurple}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconPurple}`}>
              <Users size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Banjir Informasi (Overload):</h3>
          </div>
          <div className={styles.cardContent}>
            <div className={`${styles.indicator} ${styles.indicatorPurple}`}></div>
            <p className={styles.cardDesc}>
              Masyarakat menerima terlalu banyak informasi setiap harinya, sehingga pesan penting dari pemerintah sering tertutupi oleh banyaknya konten hiburan.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className={`${styles.card} ${styles.cardYellow}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconYellow}`}>
              <Clock size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Tuntutan Kecepatan vs Keakuratan:</h3>
          </div>
          <div className={styles.cardContent}>
            <div className={`${styles.indicator} ${styles.indicatorYellow}`}></div>
            <p className={styles.cardDesc}>
              Masyarakat menuntut pemerintah untuk menjawab masalah dengan sangat cepat, padahal pemerintah butuh waktu untuk mengecek kebenaran fakta dan data terlebih dahulu.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className={`${styles.card} ${styles.cardBlue}`}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconBlue}`}>
              <Zap size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Kurangnya Literasi Digital:</h3>
          </div>
          <div className={styles.cardContent}>
            <div className={`${styles.indicator} ${styles.indicatorBlue}`}></div>
            <p className={styles.cardDesc}>
              Masih banyak masyarakat yang belum terbiasa menyaring informasi yang benar dan mudah terpancing oleh opini atau hasutan tanpa bukti.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
