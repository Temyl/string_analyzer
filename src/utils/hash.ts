import crypto from "crypto";

export function generateSHA256(value: string): string {
    return crypto.createHash("sha256").update(value).digest("hex");
}
