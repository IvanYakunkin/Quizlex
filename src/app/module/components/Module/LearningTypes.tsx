import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "./Module.module.css";
import { memo } from "react";

export const LearningTypes = memo(() => {
    const { id } = useParams();

    return (
        <div className={styles.learningTypes}>
            <Link href={id ? `/learn/module/${id}/cards` : "/learn/cards"} className={styles.learningBtn}> <Image src="/images/cards-white.png" width={50} height={50} alt="Cards" />Cards</Link>
            <Link href={id ? `/learn/module/${id}/test` : "/learn/test"} className={styles.learningBtn}> <Image src="/images/file.png" width={50} height={50} alt="Test" />Test</Link>
            <Link href={id ? `/learn/module/${id}/writing` : "/learn/writing"} className={styles.learningBtn}><Image src="/images/writing.png" width={50} height={50} alt="Writing" />Writing</Link>
            <Link href={id ? `/learn/module/${id}/match` : "/learn/match"} className={styles.learningBtn}><Image src="/images/choice.png" width={50} height={50} alt="Match" />Match</Link>
        </div>
    );
});

LearningTypes.displayName = "LearningTypes";