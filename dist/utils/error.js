/**
 * Custom error classes for better error handling
 */
/**
 * Base error class for image processing errors
 */
export class ImageProcessingError extends Error {
    errorCause;
    constructor(message, cause) {
        super(message);
        this.name = "ImageProcessingError";
        this.errorCause = cause;
        Object.setPrototypeOf(this, ImageProcessingError.prototype);
    }
}
/**
 * Error class for validation failures
 */
export class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
        Object.setPrototypeOf(this, ValidationError.prototype);
    }
}
/**
 * Error class for file-related errors
 */
export class FileError extends Error {
    filePath;
    constructor(message, filePath) {
        super(message);
        this.name = "FileError";
        this.filePath = filePath;
        Object.setPrototypeOf(this, FileError.prototype);
    }
}
