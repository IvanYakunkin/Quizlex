"use client"
import { Button } from "@/components/UI/Button/Button";
import styles from "./GetStartedBtn.module.css";

export const GetStartedBtn = () => {
    return (
        <div className={styles.getStarted}>
            <Button onClick={() => { }} fontSize="20px" style={{ margin: "0 auto" }} background="purple" width="300px" size="h-full" isBold>GET STARTED</Button>
        </div>
    )
}