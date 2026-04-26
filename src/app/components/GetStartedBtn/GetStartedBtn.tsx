"use client"
import { Button } from "@/components/UI/Button/Button";
import styles from "./GetStartedBtn.module.css";
import { useRouter } from "next/navigation";

export const GetStartedBtn = () => {
    const router = useRouter();
    const navigateToImport = () => {
        router.push("/import");
    }
    return (
        <div className={styles.getStarted}>
            <Button onClick={navigateToImport} fontSize="20px" style={{ margin: "0 auto" }} background="purple" width="300px" size="h-full" isBold>GET STARTED</Button>
        </div>
    )
}