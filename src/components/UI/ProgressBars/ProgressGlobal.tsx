import styles from "./ProgressBars.module.css";

interface ProgerssGlobalProps {
    currentWordNumber: number;
    wordsNumber: number;
}

export const ProgressGlobal = ({ currentWordNumber, wordsNumber }: ProgerssGlobalProps) => {
    const fillPercentage = wordsNumber > 0
        ? (currentWordNumber / wordsNumber) * 100
        : 0;
    return (
        <div className={styles.wrapper}>
            <div className={styles.progressContainer}>
                <div className={styles.block} style={{ width: "100%" }}>
                    <div className={styles.anchor} style={{ left: `${fillPercentage - 4}%` }}>{currentWordNumber}</div>
                    <div
                        className={styles.fill}
                        style={{ width: `${fillPercentage}%` }}
                    />
                </div>
            </div>

            <div className={styles.totalCircle}>{wordsNumber}</div>
        </div>
    );
}