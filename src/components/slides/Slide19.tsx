import React from 'react';
import { Award, ShieldCheck, TrendingUp, Clock } from 'lucide-react';
import styles from './Slide19.module.css';

export default function Slide19() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>TOLOK UKUR KEBERHASILAN (KPI)</span>
        <h2 className={styles.title}>KPI Social Media</h2>
        <p className={styles.subtitle}>
          Pemerintah Kota Sukabumi menetapkan target terukur (KPI) untuk menilai sejauh mana efektivitas pengelolaan media sosial dalam melayani warga, mengurangi keluhan, dan menjaga tingkat kepercayaan publik terhadap program-program pemerintah.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={`${styles.cardLeftBorder} ${styles.borderGreen}`}></div>
          <div className={styles.cardContent}>
            <div className={`${styles.iconWrapper} ${styles.bgGreen}`}>
              <Award size={24} className={styles.iconGreen} />
            </div>
            <div className={styles.textContent}>
              <h3 className={styles.cardTitle}>Pertumbuhan Pengikut Baru</h3>
              <p className={styles.cardDesc}>
                Target peningkatan jumlah pengikut organik (Followers) setiap bulan di seluruh platform untuk memperluas jangkauan informasi.
              </p>
            </div>
            <div className={`${styles.metricValue} ${styles.textGreen}`}>+5%</div>
          </div>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={`${styles.cardLeftBorder} ${styles.borderBlue}`}></div>
          <div className={styles.cardContent}>
            <div className={`${styles.iconWrapper} ${styles.bgBlue}`}>
              <ShieldCheck size={24} className={styles.iconBlue} />
            </div>
            <div className={styles.textContent}>
              <h3 className={styles.cardTitle}>Total Jangkauan (Reach)</h3>
              <p className={styles.cardDesc}>
                Target rata-rata jumlah akun unik yang berhasil dijangkau oleh konten komunikasi pemerintah setiap bulannya.
              </p>
            </div>
            <div className={`${styles.metricValue} ${styles.textBlue}`}>1M+</div>
          </div>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={`${styles.cardLeftBorder} ${styles.borderOrange}`}></div>
          <div className={styles.cardContent}>
            <div className={`${styles.iconWrapper} ${styles.bgOrange}`}>
              <TrendingUp size={24} className={styles.iconOrange} />
            </div>
            <div className={styles.textContent}>
              <h3 className={styles.cardTitle}>Tingkat Interaksi (Engagement)</h3>
              <p className={styles.cardDesc}>
                Target rata-rata interaksi (likes, comments, shares, saves) dari audiens terhadap setiap informasi yang diunggah ke publik.
              </p>
            </div>
            <div className={`${styles.metricValue} ${styles.textOrange}`}>5%</div>
          </div>
        </div>

        {/* Card 4 */}
        <div className={styles.card}>
          <div className={`${styles.cardLeftBorder} ${styles.borderRed}`}></div>
          <div className={styles.cardContent}>
            <div className={`${styles.iconWrapper} ${styles.bgRed}`}>
              <Clock size={24} className={styles.iconRed} />
            </div>
            <div className={styles.textContent}>
              <h3 className={styles.cardTitle}>Kecepatan Respons Keluhan</h3>
              <p className={styles.cardDesc}>
                Batas waktu maksimal admin untuk memberikan balasan awal atas keluhan atau aduan warga di kolom komentar dan pesan langsung (DM).
              </p>
            </div>
            <div className={`${styles.metricValue} ${styles.textRed}`}>&lt; 2J</div>
          </div>
        </div>
      </div>
    </div>
  );
}
