import React from 'react';
import { Star, ShieldCheck, Zap, Users } from 'lucide-react';
import styles from './Slide12.module.css';

export default function Slide12() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>PEDOMAN ALUR PENYEBARAN INFORMASI</span>
        <h2 className={styles.title}>Alur Pendistribusian Informasi Terpadu</h2>
        <p className={styles.subtitle}>
          Penyebaran informasi kepada masyarakat harus mengikuti alur yang jelas. Arahan dari pimpinan akan diolah dan disahkan oleh Dinas Kominfo, untuk kemudian disebarkan secara serentak oleh seluruh penanggung jawab di setiap dinas ke berbagai media.
        </p>
      </div>

      <div className={styles.stagesContainer}>
        {/* Stage 1 */}
        <div className={styles.stageCard}>
          <div className={styles.stageHeader}>
            <div className={styles.stageBadge}>
              <span className={styles.stageNumber}>1</span>
              TAHAP 1
            </div>
            <Star size={24} className={styles.iconPrimary} />
          </div>
          <h3 className={styles.stageTitle}>Arahan Pimpinan Daerah</h3>
          <p className={styles.stageDesc}>
            Pimpinan Daerah (Wali Kota, Wakil Wali Kota, atau Sekretaris Daerah) memberikan instruksi atau kebijakan strategis sebagai dasar informasi utama.
          </p>
        </div>

        {/* Arrow 1 */}
        <div className={styles.arrowIcon}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>

        {/* Stage 2 */}
        <div className={styles.stageCard}>
          <div className={styles.stageHeader}>
            <div className={styles.stageBadge}>
              <span className={styles.stageNumber}>2</span>
              TAHAP 2
            </div>
            <ShieldCheck size={24} className={styles.iconPrimary} />
          </div>
          <h3 className={styles.stageTitle}>Pembuatan & Verifikasi Konten</h3>
          <p className={styles.stageDesc}>
            Dinas Kominfo mengolah instruksi tersebut menjadi bahan informasi resmi yang terstandar (infografis, video, siaran pers) berdasarkan data yang sah.
          </p>
        </div>

        {/* Arrow 2 */}
        <div className={styles.arrowIcon}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>

        {/* Stage 3 */}
        <div className={styles.stageCard}>
          <div className={styles.stageHeader}>
            <div className={styles.stageBadge}>
              <span className={styles.stageNumber}>3</span>
              TAHAP 3
            </div>
            <Zap size={24} className={styles.iconPrimary} />
          </div>
          <h3 className={styles.stageTitle}>Koordinasi Antar-Dinas</h3>
          <p className={styles.stageDesc}>
            Bahan informasi resmi dibagikan secara internal kepada seluruh perwakilan humas di dinas, badan, hingga tingkat kecamatan agar memiliki kesamaan narasi.
          </p>
        </div>

        {/* Arrow 3 */}
        <div className={styles.arrowIcon}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>

        {/* Stage 4 */}
        <div className={styles.stageCard}>
          <div className={styles.stageHeader}>
            <div className={styles.stageBadge}>
              <span className={styles.stageNumber}>4</span>
              TAHAP 4
            </div>
            <Users size={24} className={styles.iconPrimary} />
          </div>
          <h3 className={styles.stageTitle}>Penyebaran ke Masyarakat</h3>
          <p className={styles.stageDesc}>
            Seluruh lembaga menyebarkan informasi tersebut secara serentak ke publik melalui berbagai media untuk memastikan masyarakat mendapat berita yang benar dan mencegah hoaks.
          </p>
        </div>
      </div>
    </div>
  );
}
