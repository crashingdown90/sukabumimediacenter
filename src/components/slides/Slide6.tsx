import React from 'react';
import { Radio, Search, Eye, Target } from 'lucide-react';
import styles from './Slide6.module.css';

export default function Slide6() {
  return (
    <div className={styles.slideContainer}>
      <div className={styles.header}>
        <span className={styles.badgeText}>SISTEM PERINGATAN DINI (EARLY WARNING SYSTEM)</span>
        <h2 className={styles.title}>Pemantauan Opini Publik 24/7</h2>
        <p className={styles.subtitle}>
          Memantau arus informasi di dunia maya selama 24 jam penuh untuk mendeteksi secara cepat isu-isu yang berkembang di masyarakat terkait kinerja Pemerintah Daerah, sehingga dapat segera ditangani dengan tepat.
        </p>
      </div>
      
      <div className={styles.cardsGrid}>
        {/* Card 1 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <Radio size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Pemantauan Media Sosial</h3>
          </div>
          <p className={styles.cardDesc}>
            Merekam dan menganalisis secara otomatis obrolan masyarakat di berbagai media sosial untuk mengetahui respons positif maupun keluhan warga secara terukur.
          </p>
          <div className={styles.cardFooter}>
            <div className={styles.statusWrapper}>
              <div className={styles.statusDot}></div>
              <span className={styles.statusText}>STATUS</span>
            </div>
            <div className={styles.tagBadge}>[Real-time]</div>
          </div>
        </div>

        {/* Card 2 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <Search size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Patroli Berita Online</h3>
          </div>
          <p className={styles.cardDesc}>
            Membaca dan mengamati pemberitaan di portal media lokal maupun nasional untuk mencegah adanya berita miring (framing) yang dapat merugikan citra pemerintah.
          </p>
          <div className={styles.cardFooter}>
            <div className={styles.statusWrapper}>
              <div className={styles.statusDot}></div>
              <span className={styles.statusText}>STATUS</span>
            </div>
            <div className={styles.tagBadge}>[Sistematis]</div>
          </div>
        </div>

        {/* Card 3 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <Eye size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Pemantauan Grup Chat</h3>
          </div>
          <p className={styles.cardDesc}>
            Mencari tahu perbincangan di dalam grup percakapan (seperti WhatsApp dan Telegram) agar bisa mencegah penyebaran hoaks sebelum menjadi viral di ruang publik.
          </p>
          <div className={styles.cardFooter}>
            <div className={styles.statusWrapper}>
              <div className={styles.statusDot}></div>
              <span className={styles.statusText}>STATUS</span>
            </div>
            <div className={styles.tagBadge}>[Taktis]</div>
          </div>
        </div>

        {/* Card 4 */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <Target size={24} color="white" />
            </div>
            <h3 className={styles.cardTitle}>Deteksi Kata Kunci Sensitif</h3>
          </div>
          <p className={styles.cardDesc}>
            Menggunakan sistem otomatis untuk mendeteksi dan memberikan peringatan (alarm) jika ada pergerakan massal kata-kata atau narasi yang bersifat fitnah terhadap pemerintah.
          </p>
          <div className={styles.cardFooter}>
            <div className={styles.statusWrapper}>
              <div className={styles.statusDot}></div>
              <span className={styles.statusText}>STATUS</span>
            </div>
            <div className={styles.tagBadge}>[Otomatis]</div>
          </div>
        </div>
      </div>
    </div>
  );
}
