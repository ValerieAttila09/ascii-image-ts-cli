/**
 * Configuration constants for ASCII image converter
 */

/**
 * ASCII characters sorted from darkest to lightest
 */
export const ASCII_CHARS = "@#9876543210?!abc;;+=-,._ " as const;

/**
 * Default converter configuration
 */
export const DEFAULT_CONFIG = {
    WIDTH: 200,
    ASPECT_RATIO_CORRECTION: 0.5,
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
    MISSING_IMAGE_PATH: "Gunakan: npm run dev <path-gambar> [lebar]",
    IMAGE_READ_FAILED: "Gagal membaca gambar",
    INVALID_WIDTH: "Lebar harus berupa angka positif",
    FILE_NOT_FOUND: "File gambar tidak ditemukan",
} as const;

/**
 * Color constants
 */
export const COLOR_CONSTANTS = {
    MAX_BRIGHTNESS: 255,
    RGB_CHANNELS: 3,
    RED_SHIFT: 24,
    GREEN_SHIFT: 16,
    BLUE_SHIFT: 8,
    COLOR_MASK: 0xff,
} as const;
