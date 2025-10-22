import { DataProperties, FilterOptions, FilterResponse, StringData } from "../internal/interface";

export class StringStore {
    private readonly store: Map<string, StringData>;

    constructor() {
        this.store = new Map();
    }

    public add(val: string, data: StringData) {
        if (this.store.has(val)) {
            throw new Error(
                'string already exist'
            );
        }

        this.store.set(val, data);
    }

    public get(val: string): StringData {
        const dstring = this.store.get(val);

        if (!dstring) {
            throw new Error(
                'string not found'
            );
        }

        return dstring;
    }

    // public getAll(): StringData[] {
    //     return Array.from(this.store.values());
    // }

    public delete(value: string): void {
        if (!this.store.has(value)) {
            throw new Error(
                "String not found"
            );
        }
        this.store.delete(value);
    }

    public clear(): void {
        this.store.clear();
    }

    // filter(predicate: (data: StringData) => boolean): string[] {
    //     return Array.from(this.store.values()).filter(predicate);
    // }
   public filter(options: FilterOptions): StringData[] {
        return Array.from(this.store.values()).filter(item => {
            if (
                options.is_palindrome !== undefined 
                && item.properties.is_palindrome !== options.is_palindrome
            )
                return false;
            if (
                options.min_length !== undefined 
                && item.properties.length < options.min_length
            )
                return false;
            if (
                options.max_length !== undefined 
                && item.properties.length > options.max_length
            )
                return false;
            if (
                options.word_count !== undefined 
                && item.properties.word_count !== options.word_count
            )
                return false;
            if (
                options.contains_character !== undefined 
                && !item.value.includes(options.contains_character)
            )
                return false;
            return true;
        });
    }


}

