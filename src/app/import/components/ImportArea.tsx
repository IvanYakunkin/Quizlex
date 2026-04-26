import { useState, useRef, useCallback, memo } from "react";
import { ImportTextarea } from "@/components/UI/ImportTextarea/ImportTextarea";
import { ISeparators, ValidationErrors } from "@/types/types";
import { Select } from "@/components/UI/SelectLanguage/Select";
import { Separators } from "./Separators";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { validateAndSanitize } from "@/utils/module/validateModule";
import { Language } from "@/generated/prisma/browser";
import { CreateCardInput, CreateModuleInput } from "@/types/module";
import { createModuleAction } from "@/services/moduleActions";
import { mapLocalModuleToApp } from "@/types/mappers/mapLocalModuleToApp";
import styles from "../page.module.css";
import { Spinner } from "@/components/UI/Spinner/Spinner";
import { Button } from "@/components/UI/Button/Button";
import { parseTextToCards, processFileContent } from "@/utils/parsers";

interface ImportAreaProps {
    previewCards: CreateCardInput[];
    changeCards: (newCards: CreateCardInput[]) => void;
    languages: Language[];
}

const separators: ISeparators[] = [
    { name: "Tab", value: "\t" },
    { name: "Space", value: " " },
    { name: ",", value: "," },
    { name: "-", value: "-" },
];

export const ImportArea = memo(({ previewCards, changeCards, languages }: ImportAreaProps) => {
    const router = useRouter();
    const { status } = useSession();
    const [activeSeparatorId, setActiveSeparatorId] = useState<number>(0);
    const [textareaContent, setTextareaContent] = useState("");
    const [selectedTermLang, setSelectedTermLang] = useState<Language>(languages[0]);
    const [selectedDefLang, setSelectedDefLang] = useState<Language>(languages[0]);
    const [buttonLoading, setButtonLoading] = useState(false);
    const [formErrors, setFormErrors] = useState<ValidationErrors>();

    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const nameInputRef = useRef<HTMLInputElement>(null);
    const descriptionInputRef = useRef<HTMLInputElement>(null);
    const fileImportRef = useRef<HTMLInputElement>(null);

    const saveWords = async () => {
        const name = nameInputRef.current?.value || "";
        const description = descriptionInputRef.current?.value || "";

        setButtonLoading(true);

        const { isValid, errors, sanitizedCards } = validateAndSanitize(name, description, previewCards);
        if (!isValid) {
            fillErrors(errors);
            setButtonLoading(false);
            return;
        }

        if (nameInputRef.current && descriptionInputRef.current) {

            const newModule: CreateModuleInput = {
                name,
                description,
                termLanguageId: selectedTermLang.id,
                definitionLanguageId: selectedDefLang.id,
                cards: sanitizedCards,
            }

            if (status === "authenticated") {
                const moduleResponse = await createModuleAction(newModule);

                if (moduleResponse.error || !moduleResponse.data) {
                    alert(`Error: ${moduleResponse.error}`);
                    return;
                }

                if (moduleResponse) {
                    const moduleUrl = `/module/${moduleResponse.data.id}`;
                    router.push(moduleUrl);
                }

            } else {
                const appModule = mapLocalModuleToApp(newModule, languages);
                appModule.isLocal = true;
                localStorage.setItem('module', JSON.stringify(appModule));
                router.push("/module");
            }
        }

        setButtonLoading(false);
    }

    const fillErrors = (errors: ValidationErrors) => {
        setFormErrors(errors);
        if (errors.name) nameInputRef.current?.focus();
        else if (errors.description) descriptionInputRef.current?.focus();
        else if (errors.cards) {
            textareaRef.current?.focus();
            alert(errors.cards);
        }

        return false;
    }

    const changeTermLang = useCallback((newLang: Language) => {
        setSelectedTermLang(newLang);
    }, []);

    const changeDefLang = useCallback((newLang: Language) => {
        setSelectedDefLang(newLang);
    }, []);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        const currentSeparator = separators[activeSeparatorId].value;

        reader.onload = (e) => {
            const rawText = e.target?.result;

            if (typeof rawText === 'string') {
                const processedText = processFileContent(rawText, file.name, currentSeparator);

                setTextareaContent(processedText);

                const cards = parseTextToCards(processedText, currentSeparator);
                changeCards(cards);
            }

            event.target.value = '';
        };

        reader.onerror = () => console.error("File reading failed");
        reader.readAsText(file);
    };

    const handleImportButtonClick = () => {
        fileImportRef.current?.click();
    };

    const onContentChange = (text: string) => {
        setTextareaContent(text);
        const previewTerms = parseTextToCards(text, separators[activeSeparatorId].value);
        changeCards(previewTerms);
    };

    const changeSeparator = useCallback((id: number) => {
        setActiveSeparatorId(id);
        if (!textareaRef.current) return;
        const previewTerms = parseTextToCards(textareaRef.current.value, separators[id].value);
        changeCards(previewTerms);
    }, [changeCards]);

    return (
        <div className={styles.importArea}>
            <div className={styles.infoFields}>
                <input type="text"
                    ref={nameInputRef}
                    className={!formErrors?.name
                        ? styles.moduleField
                        : `${styles.moduleField} ${styles.error}`
                    }
                    placeholder='Name'
                />
                <input
                    type='text'
                    ref={descriptionInputRef}
                    className={!formErrors?.description
                        ? styles.moduleField
                        : `${styles.moduleField} ${styles.error}`
                    }
                    placeholder='Description'
                />
            </div>
            <div className={styles.languages}>
                <div className={styles.language}>
                    <Select
                        label="Original Language"
                        dataList={languages}
                        selectedValue={selectedTermLang}
                        changeValue={changeTermLang}
                    />
                </div>
                <div className={styles.language}>
                    <Select
                        label="Translation Language"
                        dataList={languages}
                        selectedValue={selectedDefLang}
                        changeValue={changeDefLang}
                    />
                </div>
            </div>

            <div className={styles.info}><b>Paste</b> your words here and learn!</div>

            <div className={styles.importContainer}>
                <div className={styles.areaContent}>

                    <ImportTextarea
                        separator={separators[activeSeparatorId].value}
                        onValueChange={onContentChange}
                        value={textareaContent}
                        textareaRef={textareaRef}
                    />

                    <div className={styles.menu}>
                        <Separators
                            separators={separators}
                            activeSeparatorId={activeSeparatorId}
                            setActiveSeparatorId={changeSeparator}
                        />

                        <div className={styles.buttons}>
                            <div className={styles.upload} title="Import from file">
                                <Button onClick={handleImportButtonClick} size="full" background="primary" fontSize="1.1em" isBold>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 2l.117 .007a1 1 0 0 1 .876 .876l.007 .117v4l.005 .15a2 2 0 0 0 1.838 1.844l.157 .006h4l.117 .007a1 1 0 0 1 .876 .876l.007 .117v9a3 3 0 0 1 -2.824 2.995l-.176 .005h-10a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-14a3 3 0 0 1 2.824 -2.995l.176 -.005zm0 9l-.09 .004l-.058 .007l-.118 .025l-.105 .035l-.113 .054l-.111 .071a1 1 0 0 0 -.112 .097l-2.5 2.5a1 1 0 0 0 0 1.414l.094 .083a1 1 0 0 0 1.32 -.083l.793 -.793v3.586a1 1 0 0 0 2 0v-3.585l.793 .792a1 1 0 0 0 1.414 -1.414l-2.5 -2.5l-.082 -.073l-.104 -.074l-.098 -.052l-.11 -.044l-.112 -.03l-.126 -.017z" /><path d="M19 7h-4l-.001 -4.001z" /></svg>
                                </Button>
                                <input
                                    type="file"
                                    ref={fileImportRef}
                                    onChange={handleFileChange}
                                    style={{ display: 'none' }}
                                    accept=".csv,.txt"
                                />
                            </div>
                            <div className={styles.save}>
                                <Button onClick={saveWords} size="full" fontSize="1.1em" isBold>
                                    {buttonLoading
                                        ?
                                        <Spinner innerColor="var(--blue-color-600)" />
                                        :
                                        <div className={styles.saveBtnContent}>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2" /><path d="M10 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M14 4l0 4l-6 0l0 -4" />
                                            </svg>
                                            <span>Save</span>
                                        </div>
                                    }
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

ImportArea.displayName = "ImportArea";