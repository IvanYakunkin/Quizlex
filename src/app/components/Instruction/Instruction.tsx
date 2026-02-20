import { AnimatedBlock } from "../AnimatedBlock/AnimatedBlock";
import styles from "./Instruction.module.css";

export const Instruction = () => {
    const blocks = [
        { title: "Import Words", desc: "Paste your words or import from another app" },
        { title: "Study Flashcards", desc: "Flip cards and memorize vocabulary" },
        { title: "Repeat & Master", desc: "Review regularly and improve your memory" },
    ];
    return (
        <section className={styles.instruction}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    How Quizlex Works
                </h2>
                <div className={styles.blocks}>
                    {blocks.map((b, i) => (
                        <AnimatedBlock key={i} delay={i * 200}>
                            <div className={styles.block}>
                                <h3 className={styles.blockName}>{b.title}</h3>
                                <p className={styles.blockValue}>{b.desc}</p>
                            </div>
                        </AnimatedBlock>
                    ))}
                </div>
            </div>
        </section>
    );
}