# String Analyzer API

A Node.js/TypeScript API for analyzing and managing strings.  
It supports features like checking palindromes, counting words, calculating unique characters, generating SHA256 hashes, filtering strings via query parameters or natural language, and basic CRUD operations.

---

## Features

- **Add a string**: Analyze and store string data.
- **Get a string**: Retrieve string data by value.
- **Get all strings**: List all stored strings.
- **Filter strings**: Filter by properties like palindrome, length, word count, or containing characters.
- **Natural language filtering**: Parse queries like `"all single word palindromic strings"`.
- **Delete string**: Remove a string from storage.

---

## Tech Stack

- Node.js
- TypeScript
- Express
- ULID (for unique IDs)
- Class-validator & class-transformer (for DTO validation)
- HTTP status codes (http-status-codes)
- Utilities: SHA256 hashing, palindrome check, unique character count, character frequency, word count

---

## Setup Instructions

### Prerequisites

- Node.js >= 18
- npm or yarn

### Installation
Clone the repository:

```bash
git clone https://github.com/Temyl/string_analyzer.git
cd string-analyzer

## Install dependencies:
npm install

yarn