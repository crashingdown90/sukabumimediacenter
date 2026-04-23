import React from 'react';
import { Landmark, Radio, Target, Network, Users } from 'lucide-react';
import styles from './Slide10.module.css';

export default function Slide10() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <h2 className={styles.title}>Manajemen Komunikasi</h2>
        <span className={styles.subtitle}>HIERARKI ORKESTRASI KOMUNIKASI DAN PUBLIKASI TERPUSAT</span>
      </div>
      
      <div className={styles.flowchart}>
        {/* Top Level */}
        <div className={styles.topLevel}>
          {/* Left */}
          <div className={styles.nodeTopSmall}>
            <div className={`${styles.iconCircleOutline} ${styles.iconRed}`}>
              <Landmark size={20} />
            </div>
            <span className={styles.nodeLabel}>Kepala Daerah</span>
          </div>
          
          {/* Center */}
          <div className={styles.nodeTopCenter}>
            <div className={styles.iconCircleFilled}>
              <Radio size={24} color="white" />
            </div>
            <span className={styles.nodeLabelCenter}>Tim Media Center</span>
          </div>
          
          {/* Right */}
          <div className={styles.nodeTopSmall}>
            <div className={`${styles.iconCircleOutline} ${styles.iconOrange}`}>
              <Target size={20} />
            </div>
            <span className={styles.nodeLabel}>Sekda</span>
          </div>
          
          {/* Connecting dashed line behind top level */}
          <div className={styles.topDashedLine}></div>
        </div>
        
        {/* Vertical Dashed Line 1 */}
        <div className={styles.verticalDashedLine1}></div>
        
        {/* Middle Box */}
        <div className={styles.middleBox}>
          <div className={styles.middleIconWrapper}>
            <Network size={28} className={styles.iconGreen} />
          </div>
          <div className={styles.middleContent}>
            <h3 className={styles.middleTitle}>DINAS KOMUNIKASI DAN INFORMATIKA</h3>
            <ul className={styles.list}>
              <li>
                <div className={styles.checkCircle}>✓</div>
                Instansi Koordinator Utama & Walidata Daerah (Perpres No. 39 Tahun 2019).
              </li>
              <li>
                <div className={styles.checkCircle}>✓</div>
                Penanggung Jawab Keterbukaan Informasi Publik (UU No. 14 Tahun 2008).
              </li>
              <li>
                <div className={styles.checkCircle}>✓</div>
                Mengoordinasikan dan mendistribusikan narasi kebijakan pimpinan secara terpusat.
              </li>
            </ul>
          </div>
        </div>
        
        {/* Vertical Dashed Line 2 */}
        <div className={styles.verticalDashedLine2}></div>
        
        {/* Bottom Level */}
        <div className={styles.bottomLevel}>
          {/* Horizontal Dashed Line */}
          <div className={styles.bottomDashedLine}></div>
          <div className={styles.bottomIconWrapper}>
            <Users size={24} className={styles.iconDark} />
          </div>
          <h3 className={styles.bottomTitle}>Seluruh SKPD Kota Sukabumi</h3>
          <p className={styles.bottomDesc}>
            Satuan kerja operasional yang diwajibkan untuk menginduk secara mutlak pada instruksi penyuluhan<br />
            satu pintu dari orkestrator.
          </p>
        </div>
      </div>
    </div>
  );
}
