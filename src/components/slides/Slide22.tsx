import React from 'react';
import { MessageSquare, Image as ImageIcon, Clock } from 'lucide-react';
import styles from './Slide22.module.css';

export default function Slide22() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <div className={styles.badgeLine}>
          <span className={styles.badgeText}>STANDAR OPERASIONAL PROSEDUR (SOP)</span>
        </div>
        <h2 className={styles.title}>Pedoman Pengelolaan Kanal Digital</h2>
        <p className={styles.subtitle}>
          Panduan dasar yang wajib diikuti oleh seluruh pengelola media sosial di lingkungan Pemerintah Kota Sukabumi agar tampilan, bahasa, dan penyampaian informasi selalu seragam, rapi, dan mudah dipahami oleh masyarakat.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.glassCard}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapperGreen}>
              <MessageSquare size={24} className={styles.iconGreen} />
            </div>
            <h3 className={styles.cardTitle}>Gaya Bahasa & Sapaan</h3>
          </div>
          <ul className={styles.list}>
            <li>
              <strong>Sapaan Akrab:</strong> Gunakan sapaan lokal seperti "Wargi Sukabumi" agar terasa lebih dekat dan ramah dengan masyarakat.
            </li>
            <li>
              <strong>Gaya Penulisan:</strong> Tulis dengan bahasa yang profesional, jelas, dan peduli. Hindari singkatan atau istilah birokrasi yang sulit dimengerti umum.
            </li>
            <li>
              <strong>Penggunaan Emoji:</strong> Boleh menggunakan emoji secukupnya agar tulisan tidak terasa terlalu kaku atau membosankan.
            </li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className={styles.glassCard}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapperBlue}>
              <ImageIcon size={24} className={styles.iconBlue} />
            </div>
            <h3 className={styles.cardTitle}>Desain Visual & Multimedia</h3>
          </div>
          <ul className={styles.list}>
            <li>
              <strong>Posisi Logo:</strong> Letakkan logo Pemkot di kiri atas, dan logo dinas di kanan atas. Jangan mengubah bentuk atau warna asli logo.
            </li>
            <li>
              <strong>Jenis Huruf & Warna:</strong> Gunakan jenis huruf yang bersih (seperti Montserrat/Inter). Gunakan warna utama hijau dan kuning khas identitas kota.
            </li>
            <li>
              <strong>Keaslian Gambar:</strong> Dilarang keras mengedit foto untuk menambah atau menghapus orang/objek asli. Video harus berkualitas tinggi (1080p) dan memiliki teks terjemahan (subtitle).
            </li>
          </ul>
        </div>

        {/* Card 3 */}
        <div className={styles.glassCard}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapperOrange}>
              <Clock size={24} className={styles.iconOrange} />
            </div>
            <h3 className={styles.cardTitle}>Waktu Unggah Terbaik (Prime Time)</h3>
          </div>
          <ul className={styles.list}>
            <li>
              <strong>Pagi (07.00 - 08.00):</strong> Cocok untuk jadwal kegiatan wali kota, info layanan publik, dan imbauan penting.
            </li>
            <li>
              <strong>Siang (12.00 - 13.00):</strong> Waktu yang tepat untuk mengunggah infografis kebijakan atau laporan hasil kerja dinas.
            </li>
            <li>
              <strong>Malam (19.00 - 20.30):</strong> Fokus pada interaksi santai dengan warga, promosi wisata/UMKM, dan ringkasan kegiatan hari ini.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
