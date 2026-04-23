import React from 'react';
import { Camera, Video, Users, MessageSquare, Globe } from 'lucide-react';
import styles from './Slide13.module.css';

export default function Slide13() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>KATEGORISASI KANAL PUBLIKASI & DEMOGRAFI SASARAN KOTA SUKABUMI</span>
        <h2 className={styles.title}>Panduan Pengelolaan Saluran Media</h2>
        <p className={styles.subtitle}>
          Setiap media sosial memiliki karakteristik dan penonton yang berbeda. Oleh karena itu, seluruh dinas wajib menyesuaikan gaya bahasa, desain visual, dan jenis konten sesuai dengan platform yang digunakan agar informasi dapat diterima dengan baik.
        </p>
      </div>

      <div className={styles.cardsGrid}>
        {/* Card 1: Instagram */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderRed}`}></div>
          <div className={styles.iconWrapperRed}>
            <Camera size={24} color="white" />
          </div>
          <h3 className={styles.cardTitle}>Kanal Instagram</h3>
          
          <div className={`${styles.targetBox} ${styles.targetBoxRed}`}>
            <span className={styles.targetLabel}>TARGET AUDIENCE</span>
            <strong className={styles.targetAudience}>Generasi Milenial & Masyarakat Perkotaan (18-35 Tahun).</strong>
          </div>
          
          <div className={styles.strategySection}>
            <div className={styles.strategyLabel}>
              <div className={styles.strategyDot}></div>
              STRATEGI & VOICE
            </div>
            <p className={styles.strategyDesc}>
              Gunakan desain gambar yang menarik (infografis), dokumentasi kegiatan yang rapi, serta perbanyak interaksi melalui kuis atau tanya-jawab. Gunakan bahasa semi-formal yang ramah.
            </p>
          </div>
        </div>

        {/* Card 2: TikTok */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderBlack}`}></div>
          <div className={styles.iconWrapperBlack}>
            <Video size={24} color="white" />
          </div>
          <h3 className={styles.cardTitle}>Video Vertikal TikTok</h3>
          
          <div className={`${styles.targetBox} ${styles.targetBoxBlack}`}>
            <span className={styles.targetLabel}>TARGET AUDIENCE</span>
            <strong className={styles.targetAudience}>Generasi Z (13-25 Tahun) & Pengguna Aktif.</strong>
          </div>
          
          <div className={styles.strategySection}>
            <div className={styles.strategyLabel}>
              <div className={styles.strategyDot}></div>
              STRATEGI & VOICE
            </div>
            <p className={styles.strategyDesc}>
              Buat video pendek yang menarik (B-Roll) dengan menggunakan musik yang sedang tren. Sampaikan edukasi dengan gaya yang sangat santai dan tidak kaku.
            </p>
          </div>
        </div>

        {/* Card 3: Facebook */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderBlue}`}></div>
          <div className={styles.iconWrapperBlue}>
            <Users size={24} color="white" />
          </div>
          <h3 className={styles.cardTitle}>Halaman Resmi Facebook</h3>
          
          <div className={`${styles.targetBox} ${styles.targetBoxBlue}`}>
            <span className={styles.targetLabel}>TARGET AUDIENCE</span>
            <strong className={styles.targetAudience}>Kelompok Dewasa, Orang Tua & Tokoh Masyarakat (35-55+ Tahun).</strong>
          </div>
          
          <div className={styles.strategySection}>
            <div className={styles.strategyLabel}>
              <div className={styles.strategyDot}></div>
              STRATEGI & VOICE
            </div>
            <p className={styles.strategyDesc}>
              Gunakan format cerita yang lebih panjang beserta galeri foto kegiatan lengkap. Jawab komentar warga dengan gaya bahasa kekeluargaan dan sopan.
            </p>
          </div>
        </div>

        {/* Card 4: Twitter (X) */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderBlack}`}></div>
          <div className={styles.iconWrapperBlack}>
            <MessageSquare size={24} color="white" />
          </div>
          <h3 className={styles.cardTitle}>Kanal X (Twitter)</h3>
          
          <div className={`${styles.targetBox} ${styles.targetBoxBlack}`}>
            <span className={styles.targetLabel}>TARGET AUDIENCE</span>
            <strong className={styles.targetAudience}>Wartawan, Tokoh Publik & Pengamat Kebijakan.</strong>
          </div>
          
          <div className={styles.strategySection}>
            <div className={styles.strategyLabel}>
              <div className={styles.strategyDot}></div>
              STRATEGI & VOICE
            </div>
            <p className={styles.strategyDesc}>
              Gunakan untuk merespons aduan secara cepat (real-time). Buat penjelasan berseri (utas/thread) yang ringkas, tegas, dan langsung pada intinya.
            </p>
          </div>
        </div>

        {/* Card 5: Website */}
        <div className={styles.card}>
          <div className={`${styles.cardTopBorder} ${styles.borderGreen}`}></div>
          <div className={styles.iconWrapperGreen}>
            <Globe size={24} color="white" />
          </div>
          <h3 className={styles.cardTitle}>Portal Website Resmi</h3>
          
          <div className={`${styles.targetBox} ${styles.targetBoxGreen}`}>
            <span className={styles.targetLabel}>TARGET AUDIENCE</span>
            <strong className={styles.targetAudience}>Media Nasional, Akademisi, Peneliti & Investor.</strong>
          </div>
          
          <div className={styles.strategySection}>
            <div className={styles.strategyLabel}>
              <div className={styles.strategyDot}></div>
              STRATEGI & VOICE
            </div>
            <p className={styles.strategyDesc}>
              Sajikan data resmi, dokumen hukum, dan siaran pers dengan validitas tinggi. Wajib menggunakan tata bahasa Indonesia baku dan sangat resmi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
