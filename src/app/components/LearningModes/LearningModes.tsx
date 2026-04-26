import { AnimatedBlock } from "../AnimatedBlock/AnimatedBlock";
import styles from "./LearningModes.module.css";
import Image from "next/image";

export const LearningModes = () => {

    const learningModes = [
        { id: 0, name: "Test", image: "/images/search.png", description: "Answer multiple choice questions and check your knowledge." },
        { id: 1, name: "Writing", image: "/images/creative-writing.png", description: "Practice writing words to memorize them faster." },
        { id: 2, name: "Flashcards", image: "/images/card-games.png", description: "Flip cards and repeat until you remember the words." },
        { id: 3, name: "Match", image: "/images/choose.png", description: "Match words under time pressure for a fun challenge." }
    ]

    return (
        <section className={styles.learningModes}>
            <h2 className={styles.title}>Learn Words Your Way</h2>
            <div className={styles.modes}>
                {learningModes.map(mode => (
                    <AnimatedBlock key={mode.id}>
                        <div className={styles.mode}>
                            <Image src={mode.image} width={60} height={60} alt="Learning mode" />
                            <h3>{mode.name}</h3>
                            <p>{mode.description}</p>
                        </div>
                    </AnimatedBlock>
                ))}
            </div>
        </section>
    );
}