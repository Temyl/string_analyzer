import { FilterOptions } from "../internal/interface";

export function parseNaturalLanguageQuery(query: string): FilterOptions {
    const lower = query.toLowerCase(); 
    const filters: FilterOptions = {};

    
    if (lower.includes("palindromic")) {
        filters.is_palindrome = true;
    }

    if (lower.includes("single word") || lower.includes("one word")) {
        filters.word_count = 1;
    }

    const longerMatch = lower.match(/longer than (\d+) characters?/);
    if (longerMatch) {
        filters.min_length = Number(longerMatch[1]) + 1;
    }

    const shorterMatch = lower.match(/shorter than (\d+) characters?/);
    if (shorterMatch) {
        filters.max_length = Number(shorterMatch[1]) - 1;
    }

    const containsMatch = lower.match(/containing (?:the letter )?([a-z])/);
    if (containsMatch) {
        filters.contains_character = containsMatch[1];
    }

    if (lower.includes("first vowel")) {
        filters.contains_character = "a"; 
    }

    if (Object.keys(filters).length === 0) {
        throw new Error("Unable to parse natural language query");
    }

    return filters;
}
