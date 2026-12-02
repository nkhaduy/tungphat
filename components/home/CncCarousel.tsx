"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import styles from "./CncCarousel.module.css";

const slides = [
  {
    image: "/images/editorial/cnc-router-woodcut.webp",
    alt: "Dao phay CNC đang gia công bề mặt gỗ",
    caption: "Ảnh minh họa máy CNC đang phay gỗ; đã giảm kích thước và chuyển WebP, không phải máy hay quy trình tại Tùng Phát.",
    credit: "Gerda Feldmeier-Bold",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Computer-Aided-Woodcut-CNC-Bearbeitung-1.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    license: "CC BY-SA 4.0",
  },
  {
    image: "/images/editorial/cnc-cad-cam-flow.svg",
    alt: "Sơ đồ các bước từ bản vẽ CAD qua CAM và mô phỏng đến chương trình máy CNC",
    caption: "Sơ đồ khái quát CAD, CAM và đường chạy dao; trình tự, phần mềm và thiết bị thay đổi theo xưởng.",
  },
  {
    image: "/images/editorial/cnc-file-errors.svg",
    alt: "Ví dụ đường bao kín, khe hở, nét trùng và kích thước thiếu đơn vị trong bản vẽ CNC",
    caption: "Sơ đồ do Tùng Phát tự dựng để minh họa một số điểm cần rà soát trên bản vẽ.",
  },
] as const;

export function CncCarousel() {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const move = (step: number) => setActive((current) => (current + step + slides.length) % slides.length);
  const slide = slides[active];

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="Hình ảnh gia công và bản vẽ CNC" tabIndex={0}
      onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }}>
      <div className={styles.stage} onPointerDown={(event) => { startX.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId); }} onPointerCancel={() => { startX.current = null; }} onPointerUp={(event) => { if (startX.current !== null && Math.abs(event.clientX - startX.current) > 40) move(event.clientX < startX.current ? 1 : -1); startX.current = null; }}>
        {slides.map((item, index) => {
          let offset = (index - active + slides.length) % slides.length;
          if (offset > slides.length / 2) offset -= slides.length;
          if (Math.abs(offset) > 1) return null;
          const distance = Math.abs(offset);
          return <div key={item.image} className={styles.slide} aria-hidden={offset !== 0} style={{ transform: `translateX(calc(-50% + ${offset * 23}%)) translateZ(${-distance * 90}px) rotateY(${-offset * 9}deg) scale(${1 - distance * .1})`, zIndex: 2 - distance, opacity: 1 - distance * .24, filter: `blur(${distance * 1.2}px)` }}>
            <Image src={item.image} alt={offset === 0 ? item.alt : ""} fill sizes="(max-width: 768px) 75vw, 440px" className={styles.image} draggable={false} />
          </div>;
        })}
      </div>
      <p className={styles.caption} aria-live="polite">{slide.caption}{"credit" in slide ? <> {slide.credit} · <a href={slide.sourceUrl} target="_blank" rel="noreferrer">Nguồn ảnh</a> · <a href={slide.licenseUrl} target="_blank" rel="noreferrer">{slide.license}</a></> : null}</p>
      <div className={styles.controls}>
        <button type="button" aria-label="Ảnh CNC trước" onClick={() => move(-1)} className={styles.arrow}><ChevronLeft size={20} aria-hidden="true" /></button>
        <div className={styles.dots} aria-label="Chọn ảnh CNC">{slides.map((item, index) => <button key={item.image} type="button" aria-label={`Ảnh ${index + 1}: ${item.alt}`} aria-pressed={active === index} onClick={() => setActive(index)} className={styles.dot}><span /></button>)}</div>
        <button type="button" aria-label="Ảnh CNC tiếp theo" onClick={() => move(1)} className={styles.arrow}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>
      <p className="sr-only" aria-live="polite">Ảnh {active + 1} / {slides.length}: {slide.alt}</p>
    </div>
  );
}
