import { AnimatedBlock } from "../AnimatedBlock/AnimatedBlock";
import styles from "./Features.module.css";

export const Features = () => {

    const features = [
        { title: "No Registration", desc: "Start learning instantly" },
        { title: "Easy Import", desc: "Quickly transfer words" },
        { title: "Advanced Training", desc: "Different modes of word learning" },
        { title: "Completely Free", desc: "Everything is free" },
    ];

    return (
        <section className={styles.features}>
            <h2 className={styles.title}>Why Choose Quizlex?</h2>
            <div className={styles.collection}>
                {features.map((f, i) => (
                    <AnimatedBlock key={i} delay={i * 200}>
                        <div className={styles.feat}>
                            <h3 className={styles.featName}>{f.title}</h3>
                            <p>{f.desc}</p>
                        </div>
                    </AnimatedBlock>
                ))}
            </div>
        </section>
    );
}