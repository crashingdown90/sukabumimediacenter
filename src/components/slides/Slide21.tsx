import React from 'react';
import { Network, Target, Users, Megaphone } from 'lucide-react';
import styles from './Slide21.module.css';

export default function Slide21() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <span className={styles.badgeText}>PEMBAGIAN TUGAS DAN WEWENANG</span>
        </div>
        <h2 className={styles.title}>Pembagian Tugas dan Fungsi Utama</h2>
        <p className={styles.subtitle}>
          Penerapan komunikasi satu pintu membutuhkan kerja sama dari berbagai instansi. Berikut adalah pembagian tugas agar semua pesan dari Pemerintah Kota berjalan searah dan seragam.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.glassCard}>
          <div className={styles.iconWrapperGreen}>
            <Network size={28} className={styles.iconGreen} />
          </div>
          <h3 className={styles.cardTitle}>Dinas Komunikasi dan Informatika (Diskominfo)</h3>
          <ul className={styles.list}>
            <li>Menjadi koordinator utama dalam mengelola semua saluran media dan informasi digital milik pemerintah kota.</li>
            <li>Memantau percakapan dan opini masyarakat di media sosial (social media listening) terkait kinerja pemerintah.</li>
            <li>Membuat aturan standar desain dan identitas visual (brand guidelines) yang wajib diikuti oleh semua dinas.</li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className={styles.glassCard}>
          <div className={styles.iconWrapperBlue}>
            <Target size={28} className={styles.iconBlue} />
          </div>
          <h3 className={styles.cardTitle}>Sukabumi Media Center</h3>
          <ul className={styles.list}>
            <li>Menjadi satu-satunya pihak resmi yang mewakili Pemerintah Kota dalam mengeluarkan pernyataan penting ke masyarakat.</li>
            <li>Menyusun dan menerbitkan arahan pimpinan (Wali Kota) menjadi satu informasi resmi yang jelas dan terpadu.</li>
            <li>Menyaring dan menyunting seluruh draf informasi dari berbagai dinas sebelum dipublikasikan ke publik.</li>
          </ul>
        </div>

        {/* Card 3 */}
        <div className={styles.glassCard}>
          <div className={styles.iconWrapperYellow}>
            <Megaphone size={28} className={styles.iconYellow} />
          </div>
          <h3 className={styles.cardTitle}>Prokopim / Humas Setda</h3>
          <ul className={styles.list}>
            <li>Mengelola komunikasi terkait agenda kegiatan, kunjungan, dan kebijakan strategis pimpinan daerah.</li>
            <li>Menyusun siaran pers resmi (press release) dan menjaga hubungan baik dengan rekan-rekan media serta wartawan.</li>
            <li>Berkoordinasi untuk menentukan Juru Bicara Resmi Pemerintah Kota saat merespons isu-isu penting berskala luas.</li>
          </ul>
        </div>

        {/* Card 4 */}
        <div className={styles.glassCard}>
          <div className={styles.iconWrapperPurple}>
            <Users size={28} className={styles.iconPurple} />
          </div>
          <h3 className={styles.cardTitle}>Pengelola Informasi Tingkat OPD</h3>
          <ul className={styles.list}>
            <li>Mengelola media sosial masing-masing dinas dengan target membagikan informasi minimal satu kali per hari.</li>
            <li>Merespons dan menyelesaikan keluhan dari masyarakat terkait pelayanan publik maksimal dalam waktu 1x24 jam.</li>
            <li>Membuat konten edukasi sesuai bidang dinasnya serta ikut menyebarkan pesan resmi utama dari Pemerintah Kota.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
