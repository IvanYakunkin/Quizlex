"use client";

import { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import styles from "./AnimatedBlock.module.css";

export function AnimatedBlock({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
    const [ref, visible] = useInView<HTMLDivElement>();

    return (
        <div
            ref={ref}
            className={`${visible ? styles.show : styles.hidden}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}