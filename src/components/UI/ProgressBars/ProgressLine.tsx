import styles from "./ProgressBars.module.css";

interface ProgressLine {
    currentWordNumber: number;
    wordsNumber: number;
}

export const ProgressLine = ({ currentWordNumber, wordsNumber }: ProgressLine) => {

    const fillPercentage = wordsNumber > 0
        ? (currentWordNumber / wordsNumber) * 100
        : 0;


    return (
        <div className={styles.wrapper}>
            <div className={styles.progressContainer}>
                <div className={styles.block} style={{ width: "100%", height: "5px" }}>
                    <div
                        className={styles.fill}
                        style={{ width: `${fillPercentage}%`, height: "5px" }}
                    />
                </div>
            </div>
        </div>
    );
}