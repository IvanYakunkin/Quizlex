import { describe, it, expect } from 'vitest';
import { parseTextToCards, processFileContent } from './parsers';

describe('parseTextToCards', () => {
    const separator = '-';

    it('should parse standard text correctly', () => {
        const input = 'Apple - Яблоко\nBanana - Банан';
        const result = parseTextToCards(input, separator);

        expect(result).toHaveLength(2);
        expect(result[0]).toMatchObject({ term: 'Apple', definition: 'Яблоко', id: 0 });
        expect(result[1]).toMatchObject({ term: 'Banana', definition: 'Банан', id: 1 });
    });

    it('must remove extra spaces (trim)', () => {
        const input = '  Apple   -   Яблоко  ';
        const result = parseTextToCards(input, separator);

        expect(result[0].term).toBe('Apple');
        expect(result[0].definition).toBe('Яблоко');
    });

    it('should ignore empty lines', () => {
        const input = 'Apple - Яблоко\n\n\nBanana - Банан\n';
        const result = parseTextToCards(input, separator);

        expect(result).toHaveLength(2);
    });

    it('should work if only one field is filled in (term or definition)', () => {
        const input = 'OnlyTerm -\n - OnlyDefinition';
        const result = parseTextToCards(input, separator);

        expect(result[0].term).toBe('OnlyTerm');
        expect(result[0].definition).toBe('');
        expect(result[1].term).toBe('');
        expect(result[1].definition).toBe('OnlyDefinition');
    });

    it('should correctly handle custom separators (e.g. Tab)', () => {
        const tabSeparator = '\t';
        const input = 'Apple\tЯблоко';
        const result = parseTextToCards(input, tabSeparator);

        expect(result[0].term).toBe('Apple');
        expect(result[0].definition).toBe('Яблоко');
    });

    it('should return an empty array on empty input', () => {
        expect(parseTextToCards('', '-')).toEqual([]);
        expect(parseTextToCards('\n  \n', '-')).toEqual([]);
    });

    it('If there are multiple separators in a line, it should take the first two elements', () => {
        const input = 'Word - Def - Extra Info';
        const result = parseTextToCards(input, separator);

        expect(result[0].term).toBe('Word');
        expect(result[0].definition).toBe('Def');
    });
});

describe('processFileContent', () => {
    const separator = '-';

    describe('CSV processing', () => {
        it('should parse simple CSV correctly', () => {
            const csv = 'hello,привет\nworld,мир';
            const result = processFileContent(csv, 'test.csv', separator);
            expect(result).toBe('hello - привет\nworld - мир');
        });

        it('should handle semicolon (;) as a delimiter', () => {
            const csv = 'apple;яблоко\nbanana;банан';
            const result = processFileContent(csv, 'test.csv', separator);
            expect(result).toBe('apple - яблоко\nbanana - банан');
        });

        it('should remove double quotes from values', () => {
            const csv = '"hello","привет"\n"world","мир"';
            const result = processFileContent(csv, 'test.csv', separator);
            expect(result).toBe('hello - привет\nworld - мир');
        });

        it('should filter out empty lines or lines with missing definitions', () => {
            const csv = 'term1,def1\nonlyTerm,\n,onlyDef\n\nterm2,def2';
            const result = processFileContent(csv, 'test.csv', separator);
            expect(result).toBe('term1 - def1\nterm2 - def2');
        });

        it('should handle messy CSV with spaces and many commas', () => {
            const csv = '  "hello"  ,  "привет"  , , , \n"again", "снова"';
            const result = processFileContent(csv, 'test.csv', separator);
            expect(result).toBe('hello - привет\nagain - снова');
        });
    });

    describe('TXT processing', () => {
        it('should return TXT content as is, only trimmed', () => {
            const txt = '  Apple - Яблоко\nOrange - Апельсин  ';
            const result = processFileContent(txt, 'test.txt', separator);
            expect(result).toBe('Apple - Яблоко\nOrange - Апельсин');
        });
    });

    describe('Edge Cases', () => {
        it('should handle empty string input', () => {
            const result = processFileContent('', 'test.csv', separator);
            expect(result).toBe('');
        });

        it('should be case-insensitive for file extension', () => {
            const csv = 'a,b';
            const result = processFileContent(csv, 'DATA.CSV', separator);
            expect(result).toBe('a - b');
        });
    });
});