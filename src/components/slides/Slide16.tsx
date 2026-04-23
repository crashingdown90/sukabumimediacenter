import React from 'react';
import { Clock, Activity, ShieldAlert, AlertOctagon } from 'lucide-react';
import styles from './Slide16.module.css';

export default function Slide16() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <div className={styles.line}></div>
          <span className={styles.badgeText}>STANDAR OPERASIONAL PROSEDUR (SOP) PENANGANAN KRISIS</span>
        </div>
        
        <h2 className={styles.title}>Batas Waktu Maksimal Penanganan Keluhan (SLA)</h2>
        
        <p className={styles.subtitle}>
          Kecepatan merespons keluhan warga adalah prioritas utama pelayanan publik. Protokol ini mengatur batas waktu maksimal (Service Level Agreement/SLA) yang wajib dipatuhi oleh seluruh dinas agar masalah cepat terselesaikan sebelum menjadi krisis.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderGreen}`}></div>
          <div className={`${styles.iconWrapper} ${styles.iconGreen}`}>
            <Clock size={20} color="white" />
          </div>
          <h3 className={`${styles.slaTime} ${styles.textGreen}`}>&lt; 2 Jam</h3>
          <h4 className={styles.cardTitle}>Tingkat Ringan</h4>
          <p className={styles.cardDesc}>
            Wajib memberikan respons awal atau mengirimkan petugas ke lokasi untuk masalah fisik yang mengganggu aktivitas harian warga.
          </p>
          
          <div className={styles.categorySection}>
            <span className={styles.categoryLabel}>KATEGORI ISU:</span>
            <ul className={styles.list}>
              <li><span className={`${styles.dot} ${styles.bgGreen}`}></span>Pohon tumbang, lampu jalan mati</li>
              <li><span className={`${styles.dot} ${styles.bgGreen}`}></span>Antrean panjang layanan, penumpukan sampah</li>
              <li><span className={`${styles.dot} ${styles.bgGreen}`}></span>Hoaks ringan di tingkat kelurahan</li>
            </ul>
          </div>
          <div className={styles.largeNumber}>1</div>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderBlue}`}></div>
          <div className={`${styles.iconWrapper} ${styles.iconBlue}`}>
            <Activity size={20} color="white" />
          </div>
          <h3 className={`${styles.slaTime} ${styles.textBlue}`}>&lt; 6 Jam</h3>
          <h4 className={styles.cardTitle}>Tingkat Menengah</h4>
          <p className={styles.cardDesc}>
            Wajib memberikan klarifikasi resmi, permohonan maaf, dan jadwal pasti kapan perbaikan akan selesai.
          </p>
          
          <div className={styles.categorySection}>
            <span className={styles.categoryLabel}>KATEGORI ISU:</span>
            <ul className={styles.list}>
              <li><span className={`${styles.dot} ${styles.bgBlue}`}></span>Pipa PDAM bocor, mati listrik massal</li>
              <li><span className={`${styles.dot} ${styles.bgBlue}`}></span>Keluhan layanan administrasi yang berulang</li>
              <li><span className={`${styles.dot} ${styles.bgBlue}`}></span>Dugaan kelalaian petugas layanan</li>
            </ul>
          </div>
          <div className={styles.largeNumber}>2</div>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderYellow}`}></div>
          <div className={`${styles.iconWrapper} ${styles.iconYellow}`}>
            <ShieldAlert size={20} color="white" />
          </div>
          <h3 className={`${styles.slaTime} ${styles.textYellow}`}>&lt; 12 Jam</h3>
          <h4 className={styles.cardTitle}>Tingkat Tinggi</h4>
          <p className={styles.cardDesc}>
            Wajib memberikan penjelasan terperinci melalui berbagai media. Klarifikasi harus disetujui dan disampaikan langsung oleh Kepala Dinas.
          </p>
          
          <div className={styles.categorySection}>
            <span className={styles.categoryLabel}>KATEGORI ISU:</span>
            <ul className={styles.list}>
              <li><span className={`${styles.dot} ${styles.bgYellow}`}></span>Penolakan kebijakan (tarif, rekayasa lalu lintas)</li>
              <li><span className={`${styles.dot} ${styles.bgYellow}`}></span>Berita negatif yang sudah viral luas</li>
              <li><span className={`${styles.dot} ${styles.bgYellow}`}></span>Dugaan penyimpangan aturan oleh oknum dinas</li>
            </ul>
          </div>
          <div className={styles.largeNumber}>3</div>
        </div>

        {/* Card 4 */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderRed}`}></div>
          <div className={`${styles.iconWrapper} ${styles.iconRed}`}>
            <AlertOctagon size={20} color="white" />
          </div>
          <h3 className={`${styles.slaTime} ${styles.textRed}`}>Maks. 24 Jam</h3>
          <h4 className={styles.cardTitle}>Tingkat Darurat</h4>
          <p className={styles.cardDesc}>
            Penanganan langsung diambil alih oleh Wali Kota. Membutuhkan kerja sama seluruh instansi terkait dan penegak hukum untuk memulihkan keadaan.
          </p>
          
          <div className={styles.categorySection}>
            <span className={styles.categoryLabel}>KATEGORI ISU:</span>
            <ul className={styles.list}>
              <li><span className={`${styles.dot} ${styles.bgRed}`}></span>Bencana alam atau keadaan darurat besar</li>
              <li><span className={`${styles.dot} ${styles.bgRed}`}></span>Skandal atau kasus hukum berdampak nasional</li>
              <li><span className={`${styles.dot} ${styles.bgRed}`}></span>Kerusuhan atau gangguan keamanan fatal</li>
            </ul>
          </div>
          <div className={styles.largeNumber}>4</div>
        </div>
      </div>
    </div>
  );
}
