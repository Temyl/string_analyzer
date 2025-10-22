export interface DataProperties {
    length: number;
    is_palindrome: boolean;
    unique_characters: number;
    word_count: number;
    sha256_hash: string;
    character_frequency_map: Record<string, number>;
}

export interface StringData {
    id: string;
    value: string;
    properties: DataProperties;
    created_at: string;
}

export interface FilterOptions {
    is_palindrome?: boolean;
    min_length?: number;
    max_length?: number;
    word_count?: number;
    contains_character?: string;
}

export interface FilterResponse {
    data: string[];
    count: number;
    filter_applied: FilterOptions;
}
