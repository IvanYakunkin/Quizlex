"use client"

import { CardFlipper } from '@/components/UI/CardFlipper/CardFlipper';
import styles from './Intro.module.css';
import Link from "next/link";
import { useRef, useState } from 'react';

export const Intro = () => {
    const [isFlipped, setIsFlipped] = useState(false);
    const scrollRef = useRef<HTMLDivElement | null>(null);

    const scrollDown = () => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }

    return (
        <section className={styles.intro}>
            <div className={styles.heroText}>
                <h1 className={styles.heroTitle}>Learn foreign words faster with smart flashcards</h1>
                <p className={styles.heroSubtitle}>Import your word lists in seconds and start studying immediately — no registration required.</p>
                <div className={styles.buttons}>
                    <Link href="/import" className={styles.btnFilled}>Get Started</Link>
                    <Link href="#" className={styles.btnEmpty} onClick={scrollDown}>See How It Works</Link>
                </div>
            </div>

            <div className={styles.mockup}>
                <div className={styles.options}>
                    <span className={styles.option}></span>
                    <span className={styles.option}></span>
                    <span className={styles.option}></span>
                </div>

                <CardFlipper flipDirection="vertical" isFlipped={isFlipped} infinite={true} flipSpeedBackToFront={0.4} flipSpeedFrontToBack={0.4}>
                    <div className={styles.card} onMouseEnter={() => setIsFlipped(true)}>Bonjour</div>
                    <div className={styles.card} onMouseLeave={() => setIsFlipped(false)}>Hello</div>
                </CardFlipper>
            </div>
            <div className={styles.scroll} ref={scrollRef}></div>
        </section>
    );
}