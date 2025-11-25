/**
 * Configuration constants for ASCII image converter
 */
/**
 * ASCII characters sorted from darkest to lightest
 */
export declare const ASCII_CHARS: "@#9876543210?!abc;;+=-,._ ";
/**
 * Default converter configuration
 */
export declare const DEFAULT_CONFIG: {
    readonly WIDTH: 200;
    readonly ASPECT_RATIO_CORRECTION: 0.5;
};
/**
 * Error messages
 */
export declare const ERROR_MESSAGES: {
    readonly MISSING_IMAGE_PATH: "Gunakan: npm run dev <path-gambar> [lebar]";
    readonly IMAGE_READ_FAILED: "Gagal membaca gambar";
    readonly INVALID_WIDTH: "Lebar harus berupa angka positif";
    readonly FILE_NOT_FOUND: "File gambar tidak ditemukan";
};
/**
 * Color constants
 */
export declare const COLOR_CONSTANTS: {
    readonly MAX_BRIGHTNESS: 255;
    readonly RGB_CHANNELS: 3;
    readonly RED_SHIFT: 24;
    readonly GREEN_SHIFT: 16;
    readonly BLUE_SHIFT: 8;
    readonly COLOR_MASK: 255;
};
//# sourceMappingURL=constants.d.ts.map