import React, { useMemo } from 'react';
import styles from "./ImportTextarea.module.css";
import { useTextareaTab } from '@/hooks/useTextareaTab';

interface TextareaProps {
  separator: string,
  onValueChange: (val: string) => void;
  value: string;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>,
}

const placeholderLinesNumber: number = 3;

export const ImportTextarea: React.FC<TextareaProps> = ({ separator, onValueChange, value, textareaRef }) => {

  const handleKeyDown = useTextareaTab(onValueChange)

  const textareaChanged = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    onValueChange(event.target.value);
  }

  const separatorPlaceholder = useMemo(() => {
    if (value) return "";
    let sPlaceholders = "";
    for (let i = 0; i < placeholderLinesNumber; i++) {
      sPlaceholders += `Word ${i + 1} ${separator} Definition ${i + 1}\n`;
    }
    return sPlaceholders;
  }, [separator, value]);

  return (
    <textarea
      className={styles.import__textarea}
      ref={textareaRef}
      value={value}
      onChange={textareaChanged}
      onKeyDown={handleKeyDown}
      placeholder={separatorPlaceholder}>
    </textarea>
  );
};
