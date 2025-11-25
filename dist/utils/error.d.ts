/**
 * Custom error classes for better error handling
 */
/**
 * Base error class for image processing errors
 */
export declare class ImageProcessingError extends Error {
    readonly errorCause?: unknown;
    constructor(message: string, cause?: unknown);
}
/**
 * Error class for validation failures
 */
export declare class ValidationError extends Error {
    constructor(message: string);
}
/**
 * Error class for file-related errors
 */
export declare class FileError extends Error {
    readonly filePath: string;
    constructor(message: string, filePath: string);
}
//# sourceMappingURL=error.d.ts.map