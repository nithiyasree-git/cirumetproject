
"use client";
import React, { useEffect } from 'react';
import styles from './Simulator.module.css';

export default function NatureLayer() {
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            document.querySelectorAll(`.${styles.leaf}`).forEach((el, i) => {
                const leaf = el as HTMLElement;
                const factor = (i + 1) * 0.4;
                leaf.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
            document.querySelectorAll(`.${styles.orb}`).forEach((el, i) => {
                const orb = el as HTMLElement;
                const factor = (i + 1) * 0.15;
                orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className={styles.natureLayer} id="nature-layer">
            <div className={`${styles.leaf} ${styles['leaf-1']}`}>🍃</div>
            <div className={`${styles.leaf} ${styles['leaf-2']}`}>🌿</div>
            <div className={`${styles.leaf} ${styles['leaf-3']}`}>🍂</div>
            <div className={`${styles.leaf} ${styles['leaf-4']}`}>🍃</div>
            <div className={`${styles.leaf} ${styles['leaf-5']}`}>🌱</div>
            <div className={`${styles.leaf} ${styles['leaf-6']}`}>🍂</div>
            <div className={`${styles.leaf} ${styles['leaf-7']}`}>🍃</div>
            <div className={`${styles.leaf} ${styles['leaf-8']}`}>🌿</div>
            <div className={`${styles.leaf} ${styles['leaf-9']}`}>🍃</div>
            <div className={`${styles.leaf} ${styles['leaf-10']}`}>🌱</div>
            <div className={`${styles.leaf} ${styles['leaf-11']}`}>🍂</div>
            <div className={`${styles.leaf} ${styles['leaf-12']}`}>🌿</div>
            <div className={`${styles.leaf} ${styles['leaf-13']}`}>🍃</div>
            <div className={`${styles.orb} ${styles['orb-1']}`}></div>
            <div className={`${styles.orb} ${styles['orb-2']}`}></div>
            <div className={`${styles.orb} ${styles['orb-3']}`}></div>
            <div className={`${styles.orb} ${styles['orb-4']}`}></div>
            <div className={styles.particle} id="particle-container"></div>
        </div>
    );
}
