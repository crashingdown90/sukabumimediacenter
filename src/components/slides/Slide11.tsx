import React from 'react';
import { UserCheck, Globe, Smartphone, ShieldAlert } from 'lucide-react';
import styles from './Slide11.module.css';

export default function Slide11() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.topSection}>
        <h2 className={styles.title}>Penunjukan Penanggung Jawab Informasi Dinas</h2>
        <span className={styles.subtitle}>WAJIB MENUNJUK 1 (SATU) ORANG SEBAGAI PENANGGUNG JAWAB KOMUNIKASI DI SETIAP DINAS</span>
        <p className={styles.description}>
          Untuk mendukung kebijakan komunikasi satu pintu, Kepala Dinas wajib menunjuk 1 (satu) orang khusus sebagai Penanggung Jawab Informasi. Tugas utama mereka meliputi:
        </p>
      </div>

      <div className={styles.bottomSection}>
        {/* Left Diagram */}
        <div className={styles.diagramLeft}>
          <div className={styles.circleOuter}>
            <div className={styles.circleInner}>
              <UserCheck size={40} className={styles.iconPrimary} />
            </div>
          </div>
          <div className={styles.badgeLabel}>1 ORANG</div>
          <h3 className={styles.diagramTitle}>
            PENANGGUNG JAWAB<br />INFORMASI DINAS
          </h3>
        </div>

        {/* Connector SVG */}
        <div className={styles.connector}>
          <svg width="150" height="250" viewBox="0 0 150 250" fill="none">
            {/* Top branch */}
            <path d="M0 125 L30 125 L50 50 L150 50" stroke="#0d9488" strokeWidth="3" strokeDasharray="10 10" />
            <circle cx="50" cy="50" r="5" fill="#0d9488" />
            
            {/* Middle branch */}
            <path d="M0 125 L150 125" stroke="#0d9488" strokeWidth="3" strokeDasharray="10 10" />
            <circle cx="30" cy="125" r="5" fill="#0d9488" />
            
            {/* Bottom branch */}
            <path d="M30 125 L50 200 L150 200" stroke="#0d9488" strokeWidth="3" strokeDasharray="10 10" />
            <circle cx="50" cy="200" r="5" fill="#0d9488" />
          </svg>
        </div>

        {/* Right Cards */}
        <div className={styles.cardsRight}>
          {/* Card 1 */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <Globe size={24} className={styles.iconCard} />
              </div>
              <h4 className={styles.cardTitle}>KOMUNIKASI PUBLIK</h4>
            </div>
            <p className={styles.cardDesc}>
              Menjadi perwakilan resmi dinas dalam menyediakan data publik, serta memastikan setiap informasi yang disampaikan sejalan dengan kebijakan Dinas Kominfo.
            </p>
          </div>

          {/* Card 2 */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <Smartphone size={24} className={styles.iconCard} />
              </div>
              <h4 className={styles.cardTitle}>MENGELOLA MEDIA SOSIAL</h4>
            </div>
            <p className={styles.cardDesc}>
              Aktif mengelola media sosial dinas dengan desain yang seragam dan ikut menyebarkan program-program pemerintah kota secara serentak.
            </p>
          </div>

          {/* Card 3 */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <ShieldAlert size={24} className={styles.iconCard} />
              </div>
              <h4 className={styles.cardTitle}>LAYANAN ADUAN WARGA</h4>
            </div>
            <p className={styles.cardDesc}>
              Bertindak sebagai pihak pertama yang merespons dan menindaklanjuti aduan masyarakat terkait pelayanan publik di instansinya secara responsif dan solutif.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
