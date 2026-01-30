import { BaseCard } from "@/types/module";

export const parseTextToCards = (text: string, separator: string): BaseCard[] => {
    return text.split("\n")
        .map(pair => pair.split(separator).map(el => el.trim()))
        .filter(([term, definition]) => term || definition)
        .map(([term = "", definition = ""], key) => ({
            id: key,
            term,
            definition,
            isFavorite: false
        }));
};


const normalizeCsvLine = (line: string, separator: string): string | null => {
    const columns = line
        .split(/[;,]/)
        .map(col => {
            const trimmed = col.trim();
            return trimmed.replace(/^"|"$/g, '');
        });

    const term = columns[0];
    const def = columns[1];

    return (term && def) ? `${term} ${separator} ${def}` : null;
}

export const processFileContent = (
    rawText: string,
    fileName: string,
    separator: string
): string => {
    const isCsv = fileName.toLowerCase().endsWith('.csv');

    if (isCsv) {
        return rawText
            .split(/\r?\n/)
            .map(line => normalizeCsvLine(line, separator))
            .filter(Boolean)
            .join('\n');
    }

    return rawText.trim();
};