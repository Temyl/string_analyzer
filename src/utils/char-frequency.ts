export function createCharacterFrequency(value: string): Record<string, number> {
    const map: Record<string, number> = {};

    for (const char of value) {
        map[char] = (map[char] || 0) + 1;
    }

    return map;
}
