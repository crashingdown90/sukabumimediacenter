import React from 'react';
import { AlertTriangle, ShieldAlert, Activity } from 'lucide-react';
import styles from './Slide23.module.css';

export default function Slide23() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <span className={styles.badgeText}>SOP PENANGANAN ADUAN & MANAJEMEN KRISIS</span>
        </div>
        <h2 className={styles.title}>Mitigasi & Pengendalian Siber</h2>
        <p className={styles.subtitle}>
          Prosedur teknis terintegrasi bagi pengelola informasi dalam menindaklanjuti umpan balik dari masyarakat serta kerangka respons taktis saat menghadapi eskalasi krisis komunikasi publik.
        </p>
      </div>

      <div className={styles.contentGrid}>
        {/* Left Column: SOP & Taktik */}
        <div className={styles.leftColumn}>
          <div className={styles.glassCard}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapperOrange}>
                <Activity size={24} className={styles.iconOrange} />
              </div>
              <h3 className={styles.cardTitle}>SOP Penanganan Aduan</h3>
            </div>
            <ul className={styles.list}>
              <li><strong>Maks. 3 Jam (Permohonan Info):</strong> Tanggapan langsung merujuk pada FAQ resmi.</li>
              <li><strong>Maks. 1x24 Jam (Pengaduan Layanan):</strong> Tanggapan awal via komentar &rarr; Jalur Privat (DM) untuk data &rarr; Koordinasi OPD &rarr; Laporan Progress dengan bukti.</li>
              <li><strong>Provokasi Daring:</strong> Tahan diri, hide komentar SARA/Ujaran Kebencian.</li>
            </ul>
          </div>

          <div className={styles.glassCard}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapperBlue}>
                <ShieldAlert size={24} className={styles.iconBlue} />
              </div>
              <h3 className={styles.cardTitle}>Taktik Pengendalian Ruang Siber</h3>
            </div>
            <ul className={styles.list}>
              <li><strong>Penangguhan Tayang:</strong> Hentikan jadwal konten hiburan demi menjaga empati.</li>
              <li><strong>Penyematan Darurat:</strong> Pin Pernyataan Awal atau Call Center di atas linimasa.</li>
              <li><strong>Moderasi Publik:</strong> Dilarang menghapus kritik. Sanggah disinformasi dengan rilis resmi.</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Tahapan Tindakan Krisis (Timeline) */}
        <div className={`${styles.glassCard} ${styles.rightColumn}`}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapperRed}>
              <AlertTriangle size={24} className={styles.iconRed} />
            </div>
            <h3 className={styles.cardTitle}>Tahapan Tindakan Krisis</h3>
          </div>
          
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <span className={styles.timeLabel}>Menit 0 - 30</span>
                <h4 className={styles.phaseTitle}>Fase Identifikasi Awal</h4>
                <p className={styles.phaseDesc}>Aparatur segera melaporkan anomali/kedaruratan kepada Kepala Diskominfo & Kabag Prokopim beserta bukti digital.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <span className={styles.timeLabel}>Menit 30 - 60 (Golden Hour)</span>
                <h4 className={styles.phaseTitle}>Fase Pengendalian Awal</h4>
                <p className={styles.phaseDesc}>Menerbitkan Pernyataan Awal Kedinasan (Holding Statement) secara serentak mengimbau kondusivitas.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <span className={styles.timeLabel}>Jam 2 - 12</span>
                <h4 className={styles.phaseTitle}>Fase Klarifikasi & Tindakan</h4>
                <p className={styles.phaseDesc}>Penyampaian keterangan resmi oleh Juru Bicara/Kepala OPD terkait fakta, langkah komprehensif, dan imbauan.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <span className={styles.timeLabel}>Pasca 12 Jam</span>
                <h4 className={styles.phaseTitle}>Fase Pemulihan Keadaan</h4>
                <p className={styles.phaseDesc}>Publikasi berkala mengenai kemajuan penanganan hingga krisis dinyatakan berakhir.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
