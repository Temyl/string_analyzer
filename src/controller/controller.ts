import { Request, Response, Router } from "express";
import { StringDto } from "./dto";
import { validateDto } from "./validator";
import { ulid } from "ulid";
import { isPalindrome } from "../utils/palindrome";
import { Uniquecharacter } from "../utils/unique-characters";
import { countWords } from "../utils/wordcount";
import { generateSHA256 } from "../utils/hash";
import { createCharacterFrequency } from "../utils/char-frequency";
import { DataProperties, FilterOptions, StringData } from "../internal/interface";
import { StringStore } from "../store/stringstore";
import { ApplicationError } from "../internal/error";
import { StatusCodes } from "http-status-codes";
import { parseNaturalLanguageQuery } from "../utils/languager-parser";

const route = Router();

export class stringController {
    private readonly route: Router;
    private readonly stringstore: StringStore;

    constructor() {
        this.route = Router();
        this.stringstore = new StringStore();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.route.post(
        "/strings",
        async (
            req: Request,
            res: Response,
        ) => {
            const { valid, errors, data} = await validateDto(StringDto, req.body);

            if (!valid) {
                throw new ApplicationError(
                    StatusCodes.BAD_REQUEST,
                    'Invalid request body'
                );
            }

            const { value } = data;
            let exists = false
            try {
                try {

                    this.stringstore.get(value);
                    exists = true;
                } catch {
                    exists = false;
                }

                if (exists) {
                        throw new ApplicationError(
                            StatusCodes.CONFLICT,
                            'string already exist'
                        );
                    }

            const isstring = typeof(value) === 'string'

            if (!isstring) {
                throw new ApplicationError(
                    StatusCodes.UNPROCESSABLE_ENTITY,
                    'invalid data type'
                )
            }
            const is_palindrome = isPalindrome(value);
            const value_length = value.length;
            const value_unique_character = Uniquecharacter(value);
            const value_word_count = countWords(value);
            const hashvalue = generateSHA256(value);
            const value_character_freq = createCharacterFrequency(value);
            
            let stringproperties: DataProperties;

            stringproperties = {
                length: value_length,
                is_palindrome: is_palindrome,
                unique_characters: value_unique_character,
                word_count: value_word_count,
                sha256_hash: hashvalue,
                character_frequency_map: value_character_freq,
            }

            let stringdata: StringData;

            stringdata = {
                id: ulid(),
                value: value,
                properties: stringproperties,
                created_at: new Date().toISOString(),
            } 

            this.stringstore.add(value, stringdata);

            return res.status(200).json(stringdata)
            } catch (error) {
                throw error;
            }       
        })


        this.route.get(
            '/string/:value',
            async (
                req: Request,
                res: Response,
            ) => {
                const { value } = req.params;

                try {
                    const stringData = this.stringstore.get(value);

                    const response = {
                        id: stringData.id,
                        value: value,
                        properties: stringData.properties,
                        created_at: stringData.created_at
                    }

                    return res.status(StatusCodes.OK).json(stringData);
                } catch {
                    throw new ApplicationError(
                        StatusCodes.NOT_FOUND,
                        'string does not exist'
                    )
                }
            })

            this.route.get(
                '/strings',
                async(
                    req: Request,
                    res: Response
                ) => {
                    try {
                        let filters: FilterOptions;

                        filters = {
                            is_palindrome: req.query.is_palindrome === "true" ? true: req.query.is_palindrome === "false"? false: undefined,
                            min_length: req.query.min_length ? Number(req.query.min_length) : undefined,
                            max_length: req.query.max_length ? Number(req.query.max_length) : undefined,
                            word_count: req.query.word_count ? Number(req.query.word_count) : undefined,
                            contains_character: req.query.contains_character
                                ? String(req.query.contains_character)
                                : undefined,
                        }

                        const filteredStrings = this.stringstore.filter(filters);
                        const response = {
                        data: filteredStrings,
                        count: filteredStrings.length,
                        filters_applied: filters,
                        };

                        return res.status(StatusCodes.OK).json(response);
                    } catch (error) {
                        throw error;
                    }
                })


                this.route.get(
                    '/strings/filter-by-natural-language',
                    async (
                        req: Request, 
                        res: Response
                    ) => {
                        try {

                            const natural_lang_query = req.query.query as string;

                            if (!natural_lang_query) {
                                throw new ApplicationError(
                                    StatusCodes.BAD_REQUEST,
                                    'query parameter is required'
                                );
                            }

                            let filters;
                            try {
                                filters = parseNaturalLanguageQuery(natural_lang_query);
                            } catch (err) {
                                throw new ApplicationError(
                                    StatusCodes.BAD_REQUEST,
                                    "Unable to parse natural language query"
                                );
                            }

                            const filteredStrings = this.stringstore.filter(filters);

                            const response = {
                                data: filteredStrings,
                                count: filteredStrings.length,
                                interpreted_query: {
                                    original: natural_lang_query,
                                    parsed_filters: filters
                                }
                            };

                            return res.status(StatusCodes.OK).json(response);
                        } catch (error) {
                            throw error;
                        }
                    })


                    this.route.delete(
                        '/strings/:value',
                        async(
                            req: Request,
                            res: Response
                        ) => {
                            try {

                                const value = req.params.value;

                                if (!value) {
                                    throw new ApplicationError(
                                        StatusCodes.BAD_REQUEST,
                                        "String value is required"
                                    );
                                }

                                try {
                                    this.stringstore.delete(value);
                                } catch (err) {
                                    throw new ApplicationError(
                                        StatusCodes.NOT_FOUND,
                                        "String does not exist"
                                    );
                                }

                                return res.status(StatusCodes.NO_CONTENT).send();
                            } catch (error) {
                                throw error;
                            }
                        }
                    )

    }    
}



