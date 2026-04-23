import React from 'react';
import { Activity, AlertTriangle } from 'lucide-react';
import styles from './Slide14.module.css';

export default function Slide14() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>PEMETAAN OPINI PUBLIK DENGAN KECERDASAN BUATAN (AI)</span>
        <h2 className={styles.title}>Pelacakan Sentimen & Pantauan Media Sosial</h2>
        <p className={styles.subtitle}>
          Menggunakan teknologi pemantauan obrolan publik secara langsung (real-time) untuk mendeteksi dan mengumpulkan jutaan perbincangan warga terkait kebijakan Pemerintah Kota Sukabumi. Data ini digunakan sebagai peringatan dini untuk mencegah penyebaran hoaks sekaligus mengukur tingkat kepuasan masyarakat.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Positive Sentiment Card */}
        <div className={styles.cardGreen}>
          <Activity size={48} className={styles.iconGreen} />
          <h3 className={styles.percentTextGreen}>78%</h3>
          <h4 className={styles.cardTitle}>SENTIMEN POSITIF</h4>
          <p className={styles.cardDesc}>
            Didominasi oleh apresiasi dan dukungan masyarakat terhadap program kerja dan kebijakan prioritas pemerintah daerah.
          </p>
        </div>

        {/* Critical Sentiment Card */}
        <div className={styles.cardRed}>
          <AlertTriangle size={48} className={styles.iconRed} />
          <h3 className={styles.percentTextRed}>22%</h3>
          <h4 className={styles.cardTitle}>SENTIMEN KRITIS</h4>
          <p className={styles.cardDesc}>
            Kumpulan keluhan warga terkait layanan publik serta peringatan dini terhadap potensi hoaks atau kampanye hitam di dunia maya.
          </p>
        </div>
      </div>
    </div>
  );
}
