import React from 'react';
import { ShieldCheck, Target, Radio, Grid } from 'lucide-react';
import styles from './Slide9.module.css';

export default function Slide9() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.title}>Arsitektur Komunikasi Kebijakan Satu Pintu</h2>
          <span className={styles.subtitle}>TATA KELOLA DAN HARMONISASI INFORMASI PEMERINTAH DAERAH</span>
        </div>
        
        <div className={styles.flowchart}>
          {/* Top Level */}
          <div className={styles.nodeTop}>
            <div className={styles.badgeTop}>
              <ShieldCheck size={20} color="white" />
              <div className={styles.badgeTopText}>
                <div className={styles.badgeTopTitle}>Wali Kota & Wakil Wali Kota</div>
                <div className={styles.badgeTopSubtitle}>PIMPINAN DAERAH</div>
              </div>
            </div>
            
            {/* Org Chart Top Connector */}
            <div className={styles.connectorTop}>
              <div className={styles.lineVertStart}></div>
              <div className={styles.lineHorizTop}></div>
              <div className={styles.lineVertDropLeft}></div>
              <div className={styles.lineVertDropRight}></div>
            </div>
          </div>
          
          {/* Middle Level Container */}
          <div className={styles.middleLevel}>
            {/* Left Node */}
            <div className={styles.nodeBoxLeft}>
              <div className={styles.boxHeaderLeft}>
                <div className={styles.iconCircleLeft}>
                  <Target size={18} className={styles.iconLeft} />
                </div>
                <h3 className={styles.boxTitleLeft}>SUKABUMI MEDIA CENTER</h3>
              </div>
              <p className={styles.boxDesc}>
                Satuan tim khusus beserta tenaga ahli pengolahan
                informasi yang bertugas merumuskan, menyelaraskan,
                dan mempublikasikan arahan pimpinan menjadi satu
                produk komunikasi resmi yang terpusat.
              </p>
            </div>
            
            {/* Arrow connecting middle nodes */}
            <div className={styles.middleConnector}>
              <div className={styles.arrowCircle}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </div>
            </div>
            
            {/* Right Node */}
            <div className={styles.nodeBoxRight}>
              <div className={styles.boxHeaderRight}>
                <div className={styles.iconCircleRight}>
                  <Radio size={18} className={styles.iconRight} />
                </div>
                <h3 className={styles.boxTitleRight}>SEKRETARIS DAERAH (SEKDA)</h3>
              </div>
              <p className={styles.boxDesc}>
                Koordinator utama aparatur pemerintahan yang
                berwenang memastikan integrasi lintas sektoral
                sekaligus merelai instruksi eksekutif ke seluruh jajaran
                birokrasi.
              </p>
            </div>
          </div>
          
          {/* Bottom Connector Merge */}
          <div className={styles.connectorBottom}>
            <div className={styles.lineVertStartLeft}></div>
            <div className={styles.lineVertStartRight}></div>
            <div className={styles.lineHorizBottom}></div>
            <div className={styles.lineVertDropCenter}></div>
          </div>
          
          {/* Bottom Level */}
          <div className={styles.nodeBoxBottom}>
            <div className={styles.boxHeaderBottom}>
              <Grid size={24} className={styles.iconBottom} />
            </div>
            <h3 className={styles.boxTitleBottom}>Jajaran SKPD Seluruh Kota</h3>
            <p className={styles.boxDescCenter}>
              Satuan Kerja Perangkat Daerah selaku pelaksana operasional yang diwajibkan untuk menginduk pada satu
              narasi tunggal pemerintah kota dalam proses pelayanan dan penyuluhan publik.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
