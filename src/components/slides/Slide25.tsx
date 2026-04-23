import React from 'react';
import { CheckCircle2, XCircle, FileBarChart } from 'lucide-react';
import styles from './Slide25.module.css';

export default function Slide25() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <span className={styles.badgeText}>PEDOMAN PERILAKU & EVALUASI</span>
        </div>
        <h2 className={styles.title}>Kode Etik Digital & Mekanisme Laporan</h2>
        <p className={styles.subtitle}>
          Setiap aparatur pengelola informasi terikat pada tata laksana etika profesional guna menjaga marwah institusi, serta diwajibkan menyusun laporan evaluasi kinerja secara berkala.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1: Kewajiban (Do's) */}
        <div className={styles.glassCard}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapperGreen}>
              <CheckCircle2 size={24} className={styles.iconGreen} />
            </div>
            <h3 className={styles.cardTitle}>Kewajiban & Anjuran</h3>
          </div>
          <ul className={styles.list}>
            <li><strong>Verifikasi & Validasi:</strong> Periksa keakuratan data, nomenklatur jabatan, dan tata bahasa sebelum rilis.</li>
            <li><strong>Aspek Solutif & Bahasa Efektif:</strong> Translasi bahasa birokrasi ke bahasa awam yang mudah dipahami tanpa mengubah substansi.</li>
            <li><strong>Netralitas ASN:</strong> Bebas dari politik praktis dan konflik kepentingan.</li>
            <li><strong>Transparansi Koreksi:</strong> Wajib menerbitkan pernyataan ralat resmi jika terjadi kekeliruan.</li>
          </ul>
        </div>

        {/* Card 2: Larangan (Don'ts) */}
        <div className={styles.glassCard}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapperRed}>
              <XCircle size={24} className={styles.iconRed} />
            </div>
            <h3 className={styles.cardTitle}>Larangan Pelanggaran Etika</h3>
          </div>
          <ul className={styles.list}>
            <li><strong>Reaktif & Emosional:</strong> Dilarang menanggapi dengan argumen defensif atau merendahkan publik.</li>
            <li><strong>Penyalahgunaan Fasilitas:</strong> Dilarang untuk opini pribadi atau keluhan internal pemerintahan.</li>
            <li><strong>Pembungkaman Aspirasi:</strong> Dilarang menghapus kritik/keluhan kecuali melanggar hukum positif.</li>
            <li><strong>Pelepasan Tanggung Jawab:</strong> Dilarang menolak aduan dengan dalih "bukan wewenang" tanpa koordinasi.</li>
          </ul>
        </div>

        {/* Card 3: Pelaporan */}
        <div className={styles.glassCard}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapperBlue}>
              <FileBarChart size={24} className={styles.iconBlue} />
            </div>
            <h3 className={styles.cardTitle}>Mekanisme Laporan Bulanan</h3>
          </div>
          <p className={styles.desc}>Diserahkan kepada Diskominfo dengan memuat 4 indikator utama:</p>
          <ul className={styles.list}>
            <li><strong>Pertumbuhan Audiens:</strong> Rasio penambahan pengikut di seluruh kanal.</li>
            <li><strong>Partisipasi Publik:</strong> Rata-rata keterlibatan (likes, komentar, share).</li>
            <li><strong>Penyelesaian Aduan:</strong> Persentase aduan masuk vs selesai ditangani tepat waktu.</li>
            <li><strong>Analisis Kinerja Terbaik:</strong> Evaluasi 3 konten dengan interaksi tertinggi.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
