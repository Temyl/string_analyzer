export function countWords(val: string): number {
    const trimmed = val.trim();

    if (trimmed === "") return 0;

    const words = trimmed.split(/\s+/);
    return words.length;
}
