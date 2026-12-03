"use client";

import Image from "next/image";
import styles from "./CncCarousel.module.css";

export function CncCarousel() {
  return (
    <figure className={styles.carousel}>
      <div className={styles.stage}>
        <Image src="/images/editorial/photography/cnc-machine-woodshop.webp" alt="Ảnh minh họa máy CNC đang gia công ván gỗ" fill sizes="(max-width: 768px) 100vw, 720px" className={styles.image} />
      </div>
      <figcaption className={styles.caption}>Ảnh minh họa máy CNC</figcaption>
    </figure>
  );
}
