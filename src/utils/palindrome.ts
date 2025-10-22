export function isPalindrome(value: string): boolean {
    const reverseValue = value.split('').reverse().join('');
    const isPalindrome = value === reverseValue;

    return isPalindrome;
}
