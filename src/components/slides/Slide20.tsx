import React from 'react';
import styles from './Slide20.module.css';

export default function Slide20() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <span className={styles.dotGreen}></span>
          <span className={styles.dotBlue}></span>
          <span className={styles.dotOrange}></span>
          <span className={styles.dotPurple}></span>
        </div>
        <span className={styles.badgeText}>RENCANA INDUK JANGKA MENENGAH DAERAH (2026 - 2029)</span>
        
        <h2 className={styles.title}>Peta Jalan Strategis Terpadu</h2>
        
        <p className={styles.subtitle}>
          Konstruksi kerangka kerja linimasa ini mendefinisikan capaian indikator prioritas (Milestones) bagi tata kelola implementasi infrastruktur layanan
          kehumasan. Setiap penetapan arah kebijakan telah dikalkulasikan secara rasional demi menjamin perwujudan ekosistem Kota Sukabumi sebagai
          tolok ukur transparansi birokrasi pemerintahan berskala nasional.
        </p>
      </div>

      <div className={styles.timelineContainer}>
        {/* Timeline Line */}
        <div className={styles.timelineLine}>
          <div className={styles.lineSegmentGreenBlue}></div>
          <div className={styles.lineSegmentBlueOrange}></div>
          <div className={styles.lineSegmentOrangePurple}></div>
        </div>

        <div className={styles.phasesGrid}>
          {/* Phase 1 */}
          <div className={styles.phaseColumn}>
            <div className={`${styles.yearBadge} ${styles.borderGreen}`}>2026</div>
            <div className={`${styles.card} ${styles.cardGreen}`}>
              <span className={`${styles.phaseLabel} ${styles.textGreen}`}>FASE 1</span>
              <h3 className={styles.cardTitle}>Konsolidasi Terpusat</h3>
              <div className={`${styles.titleLine} ${styles.bgGreen}`}></div>
              <p className={styles.cardDesc}>
                Pembentukan landasan operasional Pusat Komando Kendali (Command Center)
                dan pengesahan Satuan Tugas Kehumasan Terpadu guna mewujudkan sistem
                penanganan aduan responsif tersentralisasi (Single-Window System).
              </p>
              <div className={`${styles.cardCorner} ${styles.cornerGreen}`}></div>
            </div>
          </div>

          {/* Phase 2 */}
          <div className={styles.phaseColumn}>
            <div className={`${styles.yearBadge} ${styles.borderBlue}`}>2027</div>
            <div className={`${styles.card} ${styles.cardBlue}`}>
              <span className={`${styles.phaseLabel} ${styles.textBlue}`}>FASE 2</span>
              <h3 className={styles.cardTitle}>Eskalasi Sinergi Kultural</h3>
              <div className={`${styles.titleLine} ${styles.bgBlue}`}></div>
              <p className={styles.cardDesc}>
                Perluasan kemitraan berkelanjutan bersama entitas pengelola informasi
                independen dan tokoh pemengaruh opini publik (KOL) dalam rangka penetrasi
                wacana strategis pemerintah daerah hingga ke tataran masyarakat akar rumput terbawah.
              </p>
              <div className={`${styles.cardCorner} ${styles.cornerBlue}`}></div>
            </div>
          </div>

          {/* Phase 3 */}
          <div className={styles.phaseColumn}>
            <div className={`${styles.yearBadge} ${styles.borderOrange}`}>2028</div>
            <div className={`${styles.card} ${styles.cardOrange}`}>
              <span className={`${styles.phaseLabel} ${styles.textOrange}`}>FASE 3</span>
              <h3 className={styles.cardTitle}>Maturitas Pelayanan</h3>
              <div className={`${styles.titleLine} ${styles.bgOrange}`}></div>
              <p className={styles.cardDesc}>
                Integrasi seluruh instrumen serapan aspirasi publik lintas-SKPD secara sistematis dan
                langsung (Real-Time), demi menjamin rasio percepatan tindak lanjut aparat penindak
                sesuai dengan target tenggat waktu ideal kedaruratan (Golden Time).
              </p>
              <div className={`${styles.cardCorner} ${styles.cornerOrange}`}></div>
            </div>
          </div>

          {/* Phase 4 */}
          <div className={styles.phaseColumn}>
            <div className={`${styles.yearBadge} ${styles.borderPurple}`}>2029</div>
            <div className={`${styles.card} ${styles.cardPurple}`}>
              <span className={`${styles.phaseLabel} ${styles.textPurple}`}>FASE 4</span>
              <h3 className={styles.cardTitle}>Ekselensi Birokrasi Paripurna</h3>
              <div className={`${styles.titleLine} ${styles.bgPurple}`}></div>
              <p className={styles.cardDesc}>
                Pencapaian tingkat kematangan percontohan kelembagaan yang berlandaskan pada
                komputasi analisis cerdas (Big Data Analysis), menjadikan sentral instrumen mutlak
                untuk perumusan program kerja dan intervensi kewilayahan yang terukur.
              </p>
              <div className={`${styles.cardCorner} ${styles.cornerPurple}`}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
