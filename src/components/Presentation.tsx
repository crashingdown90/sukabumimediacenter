"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Home, Maximize } from "lucide-react";
import styles from "./Presentation.module.css";
import Slide1 from "./slides/Slide1";
import Slide2 from "./slides/Slide2";
import Slide3 from "./slides/Slide3";
import Slide4 from "./slides/Slide4";
import Slide5 from "./slides/Slide5";
import Slide6 from "./slides/Slide6";
import Slide8 from "./slides/Slide8";
import Slide9 from "./slides/Slide9";
import Slide10 from "./slides/Slide10";
import Slide11 from "./slides/Slide11";
import Slide12 from "./slides/Slide12";
import Slide13 from "./slides/Slide13";
import Slide14 from "./slides/Slide14";
import Slide15 from "./slides/Slide15";
import Slide16 from "./slides/Slide16";
import Slide17 from "./slides/Slide17";
import Slide18 from "./slides/Slide18";
import Slide19 from "./slides/Slide19";

import Slide21 from "./slides/Slide21";
import Slide22 from "./slides/Slide22";
import Slide23 from "./slides/Slide23";
import Slide24 from "./slides/Slide24";
import Slide25 from "./slides/Slide25";
import Slide26 from "./slides/Slide26";
import Slide27 from "./slides/Slide27";
import Slide28 from "./slides/Slide28";

const TOTAL_SLIDES = 26; // The design shows X OF 26
const IMPLEMENTED_SLIDES = 26;

const slides = [
  // BAB 1: Pendahuluan & Landasan Utama
  <Slide1 key="1" />,
  <Slide2 key="2" />,
  <Slide26 key="26" />,
  <Slide3 key="3" />,
  <Slide4 key="4" />,
  
  // BAB 2: Arsitektur Tata Kelola
  <Slide8 key="8" />,
  <Slide9 key="9" />,
  <Slide10 key="10" />,
  <Slide11 key="11" />,
  <Slide21 key="21" />,
  
  // BAB 3: Strategi Konten & Pedoman Teknis
  <Slide12 key="12" />,
  <Slide24 key="24" />,
  <Slide22 key="22" />,
  <Slide25 key="25" />,

  // BAB 4: Ekosistem Kemitraan
  <Slide13 key="13" />,
  <Slide17 key="17" />,
  <Slide18 key="18" />,
  
  // BAB 5: Sistem Intelijen & Manajemen Krisis
  <Slide6 key="6" />,
  <Slide14 key="14" />,
  <Slide15 key="15" />,
  <Slide27 key="27" />,
  <Slide5 key="5" />,
  <Slide16 key="16" />,
  <Slide23 key="23" />,
  
  // BAB 6: Pengukuran & Masa Depan
  <Slide19 key="19" />,
  
  // Penutup
  <Slide28 key="28" />,
];

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0); // 1 for next, -1 for prev

  const goToNextSlide = () => {
    if (currentSlide < IMPLEMENTED_SLIDES - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const goToPrevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space") {
        goToNextSlide();
      } else if (e.key === "ArrowLeft") {
        goToPrevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
      filter: "blur(10px)",
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
      filter: "blur(10px)",
    }),
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className={styles.container}>
      {/* Animated Aurora Background */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-1"></div>
        <div className="aurora-blob aurora-blob-2"></div>
        <div className="aurora-blob aurora-blob-3"></div>
      </div>
      
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button className={styles.iconButton} aria-label="Home">
            <Home size={20} />
          </button>
          <img 
            src="/Lambang_Kota_Sukabumi.png" 
            alt="Logo Kota Sukabumi" 
            className={styles.headerLogo} 
          />
          <div className={styles.logoInfo}>
            <span className={styles.logoTitle}>SUKABUMI DIGITAL PORTAL</span>
            <span className={styles.logoSubtitle}>MEDIA CENTER</span>
          </div>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.headerWatermark}>
            Dinas Komunikasi Dan Informatika<br/>
            Kota Sukabumi
          </div>
          <div className={styles.slideCounter}>
            SLIDE {currentSlide + 1} OF {TOTAL_SLIDES}
          </div>
          <button className={styles.iconButton} onClick={toggleFullscreen}>
            <Maximize size={18} />
          </button>
        </div>
      </header>

      {/* Main Slide Content Area */}
      <main className={styles.slideArea}>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 250, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.4 },
              filter: { duration: 0.3 }
            }}
            className={styles.slideWrapper}
          >
            {slides[currentSlide]}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Navigation */}
      <footer className={styles.footer}>
        <div className={styles.footerLeft}></div>

        <div className={styles.footerCenter}>
          <button
            className={styles.navButton}
            onClick={goToPrevSlide}
            disabled={currentSlide === 0}
          >
            <ChevronLeft size={24} />
          </button>

          <div className={styles.pagination}>
            {Array.from({ length: TOTAL_SLIDES }).map((_, index) => (
              <button
                key={index}
                className={`${styles.dot} ${
                  index === currentSlide ? styles.activeDot : ""
                } ${index >= IMPLEMENTED_SLIDES ? styles.disabledDot : ""}`}
                onClick={() => index < IMPLEMENTED_SLIDES && goToSlide(index)}
                disabled={index >= IMPLEMENTED_SLIDES}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            className={`${styles.navButton} ${styles.primaryNavButton}`}
            onClick={goToNextSlide}
            disabled={currentSlide === IMPLEMENTED_SLIDES - 1}
          >
            <ChevronRight size={24} color="white" />
          </button>
        </div>

        <div className={styles.footerRight}>
          Copyright sukabumimediacenter 2026
        </div>
      </footer>
    </div>
  );
}
