"use client";

import Image from "next/image";
import styles from "./CncCarousel.module.css";

export function CncCarousel() {
  return (
    <figure className={styles.carousel}>
      <div className={styles.stage}>
        <Image src="/images/editorial/photography/cnc-machine-woodshop.webp" alt="Máy CNC đang gia công một tấm gỗ trong xưởng mộc" fill sizes="(max-width: 768px) 100vw, 720px" className={styles.image} />
      </div>
      <figcaption className={styles.caption}>Máy CNC gia công tấm gỗ</figcaption>
    </figure>
  );
}
