import React from 'react';
import { Flag, Compass, CheckSquare } from 'lucide-react';
import styles from './Slide4.module.css';

export default function Slide4() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>FOKUS AMPLIFIKASI PRIORITAS STRATEGIS KEPEMIMPINAN</span>
        <h2 className={styles.title}>Narasi Utama Pemerintah Kota Sukabumi</h2>
        <p className={styles.subtitle}>
          Seluruh struktur diseminasi informasi dan konstruksi komunikasi publik yang dikelola secara
          kelembagaan harus berpedoman teguh pada dua identitas filosofis utama.
        </p>
      </div>
      
      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorderGreen}></div>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconGreen}`}>
              <Flag size={28} color="white" />
            </div>
            <div>
              <h3 className={styles.cardTitleGreen}>IMAN</h3>
              <p className={styles.cardSubtitleGreen}>(Inovasi, Mandiri, Agamis, Nyaman)</p>
            </div>
          </div>
          
          <h4 className={styles.sectionTitle}>LANDASAN FILOSOFIS PEMBANGUNAN</h4>
          <p className={styles.description}>
            IMAN merupakan fondasi tata kelola pemerintahan yang berorientasi pada daya cipta terbarukan, kemandirian sektoral, implementasi religiositas berwawasan kebangsaan, serta penataan ruang kota yang inklusif dan humanis.
          </p>
          
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <CheckSquare size={16} className={styles.checkIconGreen} />
              Akselerasi Layanan Publik Berbasis Digital
            </li>
            <li className={styles.listItem}>
              <CheckSquare size={16} className={styles.checkIconGreen} />
              Kemandirian Fundamental Ekonomi & UMKM
            </li>
            <li className={styles.listItem}>
              <CheckSquare size={16} className={styles.checkIconGreen} />
              Pembangunan Ekosistem Masyarakat Agamis
            </li>
            <li className={styles.listItem}>
              <CheckSquare size={16} className={styles.checkIconGreen} />
              Peningkatan Tata Kota yang Berkelanjutan
            </li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={styles.cardTopBorderTeal}></div>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.iconTeal}`}>
              <Compass size={28} color="white" />
            </div>
            <div>
              <h3 className={styles.cardTitleTeal}>MENATA KEBAIKAN</h3>
            </div>
          </div>
          
          <h4 className={styles.sectionTitle}>SPIRIT KOMUNIKASI & TATA KELOLA</h4>
          <p className={styles.description}>
            Sebuah komitmen transformatif yang mengakar pada tindakan nyata untuk merapikan, mempertahankan, dan melipatgandakan dampak kebijakan pro-rakyat demi menghadirkan peradaban kota yang lebih unggul.
          </p>
          
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <CheckSquare size={16} className={styles.checkIconTeal} />
              Transparansi & Akuntabilitas Anggaran
            </li>
            <li className={styles.listItem}>
              <CheckSquare size={16} className={styles.checkIconTeal} />
              Kolaborasi Strategis Antar Perangkat Daerah
            </li>
            <li className={styles.listItem}>
              <CheckSquare size={16} className={styles.checkIconTeal} />
              Cepat Tanggap terhadap Aspirasi Masyarakat
            </li>
            <li className={styles.listItem}>
              <CheckSquare size={16} className={styles.checkIconTeal} />
              Harmonisasi Keberagaman dan Anti-Disinformasi
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
