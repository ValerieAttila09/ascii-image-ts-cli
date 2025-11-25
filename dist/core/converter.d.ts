/**
 * Core ASCII image conversion logic
 */
/**
 * ASCII Image Converter class
 */
export declare class AsciiConverter {
    private readonly options;
    constructor(width?: number);
    /**
     * Get ASCII character based on brightness
     * @param brightness - Brightness value (0-255)
     * @returns ASCII character
     */
    private getAsciiChar;
    /**
     * Calculate target dimensions for the ASCII output
     * @param originalWidth - Original image width
     * @param originalHeight - Original image height
     * @returns Target dimensions for ASCII output
     */
    private calculateDimensions;
    /**
     * Process a single pixel and return colored ASCII character
     * @param image - Jimp image object
     * @param x - X coordinate
     * @param y - Y coordinate
     * @returns Colored ASCII character
     */
    private processPixel;
    /**
     * Convert image to ASCII art
     * @param imagePath - Path to the image file
     * @returns Promise that resolves when conversion is complete
     */
    convertImageToAscii(imagePath: string): Promise<void>;
}
//# sourceMappingURL=converter.d.ts.map