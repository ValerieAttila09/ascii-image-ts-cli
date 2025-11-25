/**
 * Core ASCII image conversion logic
 */

import { Jimp } from "jimp";
// @ts-ignore: chalk is ESM-only in v5+
import chalk from "chalk";
import type { ConverterOptions, ImageDimensions, RGBColor } from "../types/index.js";
import { ASCII_CHARS, DEFAULT_CONFIG } from "../config/constants.js";
import { extractRGB, calculateBrightness, getBrightnessIndex } from "../utils/color.js";
import { ImageProcessingError } from "../utils/error.js";

/**
 * ASCII Image Converter class
 */
export class AsciiConverter {
    private readonly options: ConverterOptions;

    constructor(width: number = DEFAULT_CONFIG.WIDTH) {
        this.options = {
            width,
            aspectRatioCorrection: DEFAULT_CONFIG.ASPECT_RATIO_CORRECTION,
        };
    }

    /**
     * Get ASCII character based on brightness
     * @param brightness - Brightness value (0-255)
     * @returns ASCII character
     */
    private getAsciiChar(brightness: number): string {
        const index = getBrightnessIndex(brightness, ASCII_CHARS.length);
        return ASCII_CHARS[index] ?? " ";
    }

    /**
     * Calculate target dimensions for the ASCII output
     * @param originalWidth - Original image width
     * @param originalHeight - Original image height
     * @returns Target dimensions for ASCII output
     */
    private calculateDimensions(originalWidth: number, originalHeight: number): ImageDimensions {
        const aspectRatio = originalHeight / originalWidth;
        const height = Math.floor(this.options.width * aspectRatio * this.options.aspectRatioCorrection);

        return {
            width: this.options.width,
            height,
        };
    }

    /**
     * Process a single pixel and return colored ASCII character
     * @param image - Jimp image object
     * @param x - X coordinate
     * @param y - Y coordinate
     * @returns Colored ASCII character
     */
    private processPixel(image: InstanceType<typeof Jimp>, x: number, y: number): string {
        const pixelColor = image.getPixelColor(x, y);
        const rgb: RGBColor = extractRGB(pixelColor);
        const brightness = calculateBrightness(rgb);
        const char = this.getAsciiChar(brightness);

        return chalk.rgb(rgb.r, rgb.g, rgb.b)(char);
    }

    /**
     * Convert image to ASCII art
     * @param imagePath - Path to the image file
     * @returns Promise that resolves when conversion is complete
     */
    async convertImageToAscii(imagePath: string): Promise<void> {
        try {
            const image = await Jimp.read(imagePath);
            const dimensions = this.calculateDimensions(image.bitmap.width, image.bitmap.height);

            image.resize({ w: dimensions.width, h: dimensions.height });

            let ascii = "";

            for (let y = 0; y < image.bitmap.height; y++) {
                for (let x = 0; x < image.bitmap.width; x++) {
                    ascii += this.processPixel(image, x, y);
                }
                ascii += "\n";
            }

            console.log(ascii);
        } catch (error) {
            throw new ImageProcessingError(
                `Failed to convert image: ${imagePath}`,
                error
            );
        }
    }
}
