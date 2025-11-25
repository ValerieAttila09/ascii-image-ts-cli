/**
 * Color processing utilities
 */

import type { RGBColor } from "../types/index.js";
import { COLOR_CONSTANTS } from "../config/constants.js";

/**
 * Extract RGB values from a pixel color integer
 * @param pixelColor - The pixel color as a 32-bit integer
 * @returns RGB color object with r, g, b values
 */
export function extractRGB(pixelColor: number): RGBColor {
    const r = (pixelColor >> COLOR_CONSTANTS.RED_SHIFT) & COLOR_CONSTANTS.COLOR_MASK;
    const g = (pixelColor >> COLOR_CONSTANTS.GREEN_SHIFT) & COLOR_CONSTANTS.COLOR_MASK;
    const b = (pixelColor >> COLOR_CONSTANTS.BLUE_SHIFT) & COLOR_CONSTANTS.COLOR_MASK;

    return { r, g, b };
}

/**
 * Calculate brightness from RGB values
 * @param color - RGB color object
 * @returns Brightness value between 0-255
 */
export function calculateBrightness(color: RGBColor): number {
    return (color.r + color.g + color.b) / COLOR_CONSTANTS.RGB_CHANNELS;
}

/**
 * Convert brightness to character index
 * @param brightness - Brightness value (0-255)
 * @param charSetLength - Length of the ASCII character set
 * @returns Index in the character set
 */
export function getBrightnessIndex(brightness: number, charSetLength: number): number {
    const normalizedBrightness = brightness / COLOR_CONSTANTS.MAX_BRIGHTNESS;
    return Math.floor(normalizedBrightness * (charSetLength - 1));
}
