/**
 * Color processing utilities
 */
import type { RGBColor } from "../types/index.js";
/**
 * Extract RGB values from a pixel color integer
 * @param pixelColor - The pixel color as a 32-bit integer
 * @returns RGB color object with r, g, b values
 */
export declare function extractRGB(pixelColor: number): RGBColor;
/**
 * Calculate brightness from RGB values
 * @param color - RGB color object
 * @returns Brightness value between 0-255
 */
export declare function calculateBrightness(color: RGBColor): number;
/**
 * Convert brightness to character index
 * @param brightness - Brightness value (0-255)
 * @param charSetLength - Length of the ASCII character set
 * @returns Index in the character set
 */
export declare function getBrightnessIndex(brightness: number, charSetLength: number): number;
//# sourceMappingURL=color.d.ts.map