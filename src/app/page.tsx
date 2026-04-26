import { Footer } from "@/components/Footer/Footer";
import { Features } from "./components/Features/Features";
import { GetStartedBtn } from "./components/GetStartedBtn/GetStartedBtn";
import { Instruction } from "./components/Instruction/Instruction";
import { Intro } from "./components/Intro/Intro";
import { LearningModes } from "./components/LearningModes/LearningModes";

export default function Page() {
    return (
        <main data-testid="main-page">
            <Intro />
            <Instruction />
            <Features />
            <LearningModes />
            <GetStartedBtn />
            <Footer />
        </main>
    );
}
