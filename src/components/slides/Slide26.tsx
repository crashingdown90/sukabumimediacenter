import React from 'react';
import { MessageSquareOff, UserX, AlertTriangle } from 'lucide-react';
import styles from './Slide26.module.css';

export default function Slide26() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>IDENTIFIKASI MASALAH UTAMA (PAIN POINTS)</span>
        <h2 className={styles.title}>Mengapa Kita Membutuhkan Media Center?</h2>
        <p className={styles.subtitle}>
          Pemerintah daerah saat ini menghadapi tantangan besar dalam komunikasi publik. Ketidakhadiran pusat kendali komunikasi yang responsif telah memunculkan tiga masalah kritis yang berdampak langsung pada tingkat kepercayaan masyarakat.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <div className={styles.iconWrapper}>
            <MessageSquareOff size={28} className={styles.iconDanger} />
          </div>
          <h3 className={styles.cardTitle}>Keluhan Warga Terabaikan</h3>
          <p className={styles.cardDesc}>
            Banyak keluhan warga di media sosial (Instagram, Facebook) terkait infrastruktur atau layanan yang tidak dijawab berhari-hari oleh dinas terkait, menciptakan kesan pemerintah lamban dan abai.
          </p>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <div className={styles.iconWrapper}>
            <UserX size={28} className={styles.iconDanger} />
          </div>
          <h3 className={styles.cardTitle}>Gaya Komunikasi Kaku</h3>
          <p className={styles.cardDesc}>
            Prestasi dan program unggulan Wali Kota gagal menjangkau kelompok anak muda (Milenial & Gen Z) karena gaya penyampaian birokrasi yang terlalu kaku dan tidak relevan dengan tren digital.
          </p>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <div className={styles.iconWrapper}>
            <AlertTriangle size={28} className={styles.iconDanger} />
          </div>
          <h3 className={styles.cardTitle}>Penyebaran Hoaks yang Cepat</h3>
          <p className={styles.cardDesc}>
            Disinformasi dan hoaks sering kali menyebar tak terkendali di berbagai grup WhatsApp warga. Pemerintah sering kali terlambat melakukan klarifikasi sebelum kepanikan terjadi.
          </p>
        </div>
      </div>
    </div>
  );
}
