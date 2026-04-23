import React from 'react';
import { PieChart, TrendingUp, Users, Map } from 'lucide-react';
import styles from './Slide24.module.css';

export default function Slide24() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <span className={styles.badgeText}>CONTENT PILLAR & RASIO PUBLIKASI</span>
        </div>
        <h2 className={styles.title}>Matriks Diseminasi Informasi</h2>
        <p className={styles.subtitle}>
          Proporsi perencanaan muatan informasi publik ini ditetapkan dengan rasio 40:30:20:10. Rasio ini dapat disesuaikan secara fleksibel oleh OPD teknis (seperti UMKM/Pariwisata) dengan tetap memprioritaskan pilar Edukasi Publik.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Pillar 1 */}
        <div className={styles.glassCard}>
          <div className={styles.cardTopBorderGreen}></div>
          <div className={styles.cardHeader}>
            <div className={styles.percentTextGreen}>40%</div>
            <div className={styles.iconWrapperGreen}>
              <PieChart size={24} className={styles.iconGreen} />
            </div>
          </div>
          <h3 className={styles.cardTitle}>Edukasi & Pelayanan Publik</h3>
          <p className={styles.cardDesc}>
            Infografis mekanisme layanan dasar, persyaratan administratif, dan imbauan keamanan/kesehatan masyarakat.
          </p>
        </div>

        {/* Pillar 2 */}
        <div className={styles.glassCard}>
          <div className={styles.cardTopBorderBlue}></div>
          <div className={styles.cardHeader}>
            <div className={styles.percentTextBlue}>30%</div>
            <div className={styles.iconWrapperBlue}>
              <TrendingUp size={24} className={styles.iconBlue} />
            </div>
          </div>
          <h3 className={styles.cardTitle}>Publikasi Kinerja & Prestasi</h3>
          <p className={styles.cardDesc}>
            Dokumentasi peresmian infrastruktur, progres APBD terukur, serta capaian penghargaan Pemerintah Daerah.
          </p>
        </div>

        {/* Pillar 3 */}
        <div className={styles.glassCard}>
          <div className={styles.cardTopBorderYellow}></div>
          <div className={styles.cardHeader}>
            <div className={styles.percentTextYellow}>20%</div>
            <div className={styles.iconWrapperYellow}>
              <Users size={24} className={styles.iconYellow} />
            </div>
          </div>
          <h3 className={styles.cardTitle}>Interaksi Publik & Muatan Ringan</h3>
          <p className={styles.cardDesc}>
            Edukasi interaktif, partisipasi publik, tanya-jawab, dan penjaringan aspirasi masyarakat secara informal.
          </p>
        </div>

        {/* Pillar 4 */}
        <div className={styles.glassCard}>
          <div className={styles.cardTopBorderPurple}></div>
          <div className={styles.cardHeader}>
            <div className={styles.percentTextPurple}>10%</div>
            <div className={styles.iconWrapperPurple}>
              <Map size={24} className={styles.iconPurple} />
            </div>
          </div>
          <h3 className={styles.cardTitle}>Promosi Potensi Daerah</h3>
          <p className={styles.cardDesc}>
            Diseminasi profil keberhasilan UMKM, pariwisata daerah, serta pelestarian kebudayaan lokal Sukabumi.
          </p>
        </div>
      </div>
    </div>
  );
}
