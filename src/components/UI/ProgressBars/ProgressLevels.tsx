"use client"

import { useEffect, useRef, useState } from "react";
import styles from "./ProgressBars.module.css";

interface ProgressLevelsProps {
    currentWordNumber: number;
    wordsNumber: number;
    wordsPerRound: number;
}

// TODO: When changing the number of words in a round, the progress bar stops working!!!
export const ProgressLevels = ({
    currentWordNumber,
    wordsNumber,
    wordsPerRound,
}: ProgressLevelsProps) => {
    const [maxBlocks, setMaxBlocks] = useState(6);
    const [displayNumber, setDisplayNumber] = useState(currentWordNumber);
    const [animating, setAnimating] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const totalRounds = Math.ceil(wordsNumber / wordsPerRound);
    const hasOverflow = totalRounds > maxBlocks;

    const totalVisibleBlocks = hasOverflow ? maxBlocks : totalRounds;

    const currentRoundIndex = Math.floor(
        (currentWordNumber - 1) / wordsPerRound
    );

    const blockWidth = 100 / totalVisibleBlocks;

    const lastRoundSize = wordsNumber % wordsPerRound || wordsPerRound;
    const isLastRound = currentRoundIndex + 1 === totalRounds;
    const currentRoundSize = isLastRound
        ? lastRoundSize
        : wordsPerRound;

    let filledBlocks = 0;
    let partialFillPercent = 0;
    const visibleLimit = totalVisibleBlocks - 2;

    if (currentWordNumber > 1) {
        if (!hasOverflow) {
            filledBlocks = currentRoundIndex;

            partialFillPercent =
                ((currentWordNumber - 1) % wordsPerRound) / currentRoundSize;

        } else {
            if (currentRoundIndex < visibleLimit) {
                filledBlocks = currentRoundIndex;
                partialFillPercent =
                    ((currentWordNumber - 1) % wordsPerRound) / wordsPerRound;
            } else {
                filledBlocks = isLastRound ? currentRoundIndex - 1 : visibleLimit;
                partialFillPercent =
                    ((currentWordNumber - 1) % wordsPerRound) / wordsPerRound;
            }
        }
    }

    useEffect(() => {
        const observer = new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            if (width < 250) setMaxBlocks(3);
            else if (width < 350) setMaxBlocks(4);
            else if (width < 500) setMaxBlocks(5);
            else setMaxBlocks(6);
        });

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (currentWordNumber === displayNumber) return;

        // eslint-disable-next-line
        setAnimating(true);

        const timeout = setTimeout(() => {
            setDisplayNumber(currentWordNumber);
            setAnimating(false);
        }, 300);

        return () => clearTimeout(timeout);
    }, [currentWordNumber, displayNumber]);

    return (
        <div className={styles.wrapper}>
            <div ref={containerRef} className={styles.progressContainer}>
                {Array.from({ length: totalVisibleBlocks }).map((_, index) => {
                    const isBlurred = hasOverflow && index === totalVisibleBlocks - 1;
                    const isFilled = index < filledBlocks;
                    const isActive = index === filledBlocks;
                    return (
                        <div
                            key={index}
                            className={`${styles.block} ${isBlurred && !isLastRound ? styles.blurred : ""
                                }`}
                            style={{ width: `${isBlurred && !isLastRound ? "20" : blockWidth}%` }}
                        >
                            {index === filledBlocks &&
                                <div
                                    className={styles.anchor}
                                    style={{ left: partialFillPercent === 0 ? `${partialFillPercent * 100}%` : `calc(${partialFillPercent * 100}% - 9px)` }}
                                >
                                    <div className={styles.viewport}>
                                        <div className={`${styles.stack} ${animating ? styles.animate : ""}`}>
                                            <div className={styles.number}>{displayNumber}</div>
                                            <div className={styles.number}>
                                                {animating ? currentWordNumber : displayNumber}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            }
                            <div
                                className={`${styles.fill} ${isFilled ? styles.filled : ""
                                    } ${isActive ? styles.active : ""
                                    }`}
                                style={
                                    isActive
                                        ? { width: `${partialFillPercent * 100}%` }
                                        : {}
                                }
                            />
                        </div>
                    );
                })}
            </div>

            <div className={styles.totalCircle}>{wordsNumber}</div>
        </div>
    );
};
