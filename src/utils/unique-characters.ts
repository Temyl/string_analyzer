export function Uniquecharacter(val: string): number {
    const uniqueSet = new Set(val);

    return uniqueSet.size;
}
