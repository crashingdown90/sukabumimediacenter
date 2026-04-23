import React from 'react';
import { Database, AlertTriangle, TrendingUp, Target } from 'lucide-react';
import styles from './Slide15.module.css';

export default function Slide15() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>PEMBUATAN KEBIJAKAN BERDASARKAN DATA PUSAT</span>
        <h2 className={styles.title}>Rekomendasi Kebijakan Berbasis Data (Big Data)</h2>
        <p className={styles.subtitle}>
          Tujuan utamanya adalah membuat kebijakan publik yang tepat sasaran dan terukur. Dengan memanfaatkan Data Terpadu (Big Data), Pemerintah Daerah tidak lagi menebak-nebak, melainkan membuat keputusan berdasarkan bukti nyata (Evidence-Based Policy) untuk memenuhi kebutuhan masyarakat dengan lebih baik.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <div className={styles.nodeBadge}>
            [ SYS.NODE-01 ]
            <div className={styles.nodeDot}></div>
          </div>
          <div className={styles.iconWrapper}>
            <Database size={24} className={styles.iconPrimary} />
          </div>
          <h3 className={styles.cardTitle}>Kebijakan Berbasis Data</h3>
          <p className={styles.cardDesc}>
            Menyusun program kerja tidak lagi dengan cara lama, melainkan menggunakan hasil analisis data keluhan dan harapan masyarakat secara langsung.
          </p>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <div className={styles.nodeBadge}>
            [ SYS.NODE-02 ]
            <div className={styles.nodeDot}></div>
          </div>
          <div className={styles.iconWrapper}>
            <AlertTriangle size={24} className={styles.iconPrimary} />
          </div>
          <h3 className={styles.cardTitle}>Pendeteksian Dini Masalah</h3>
          <p className={styles.cardDesc}>
            Mendeteksi secara cepat keluhan warga yang meningkat (misal: jalan rusak, layanan air) agar dinas terkait bisa langsung bertindak sebelum masalah membesar.
          </p>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <div className={styles.nodeBadge}>
            [ SYS.NODE-03 ]
            <div className={styles.nodeDot}></div>
          </div>
          <div className={styles.iconWrapper}>
            <TrendingUp size={24} className={styles.iconPrimary} />
          </div>
          <h3 className={styles.cardTitle}>Mencegah Penolakan Warga</h3>
          <p className={styles.cardDesc}>
            Mempelajari kemungkinan reaksi atau penolakan warga sebelum sebuah aturan disahkan, sehingga pemerintah bisa menyiapkan penjelasan yang tepat.
          </p>
        </div>

        {/* Card 4 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorder}></div>
          <div className={styles.nodeBadge}>
            [ SYS.NODE-04 ]
            <div className={styles.nodeDot}></div>
          </div>
          <div className={styles.iconWrapper}>
            <Target size={24} className={styles.iconPrimary} />
          </div>
          <h3 className={styles.cardTitle}>Evaluasi Hasil Program</h3>
          <p className={styles.cardDesc}>
            Terus mengukur Indeks Kepuasan Masyarakat (IKM) untuk menilai apakah program yang dijalankan sudah berhasil atau perlu diperbaiki pelaksanaannya.
          </p>
        </div>
      </div>
    </div>
  );
}
