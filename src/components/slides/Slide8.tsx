import React from 'react';
import { Globe, FileText, Shield, Zap } from 'lucide-react';
import styles from './Slide8.module.css';

export default function Slide8() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <div className={styles.line}></div>
          <span className={styles.badgeText}>MENCEGAH KEBINGUNGAN INFORMASI PUBLIK</span>
        </div>
        
        <h2 className={styles.title}>
          Kebijakan Komunikasi Satu Pintu
        </h2>
        
        <div className={styles.titleDivider}></div>
      </div>
      
      <p className={styles.subtitle}>
        Penerapan sistem komunikasi satu pintu untuk mencegah perbedaan informasi antar dinas, 
        memastikan semua pernyataan resmi pemerintah sejalan dan berasal dari satu sumber tepercaya.
      </p>
      
      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconGreen}`}>
              <Globe size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Satu Sumber Resmi:</h3>
          </div>
          <p className={styles.cardDesc}>
            Media Center menjadi satu-satunya pihak yang berwenang mengeluarkan pernyataan 
            resmi dan penting dari Pemerintah Kota.
          </p>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconYellow}`}>
              <FileText size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Penyelarasan Semua Dinas:</h3>
          </div>
          <p className={styles.cardDesc}>
            Semua informasi dari berbagai dinas akan disaring dan disamakan terlebih 
            dahulu agar tidak ada pesan yang bertabrakan.
          </p>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconPurple}`}>
              <Shield size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Mencegah Salah Paham:</h3>
          </div>
          <p className={styles.cardDesc}>
            Menghindari kebingungan di masyarakat yang sering terjadi akibat pernyataan 
            pejabat yang berbeda-beda satu sama lain.
          </p>
        </div>

        {/* Card 4 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconBlue}`}>
              <Zap size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Penyebaran Pesan Serentak:</h3>
          </div>
          <p className={styles.cardDesc}>
            Menyebarkan satu pesan yang sama secara serentak dan kuat di semua 
            saluran media sosial milik pemerintah.
          </p>
        </div>
      </div>
    </div>
  );
}
