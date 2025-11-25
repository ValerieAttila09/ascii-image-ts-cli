/**
 * Type definitions for ASCII image converter
 */
/**
 * RGB color representation
 */
export interface RGBColor {
    readonly r: number;
    readonly g: number;
    readonly b: number;
}
/**
 * Image dimensions
 */
export interface ImageDimensions {
    readonly width: number;
    readonly height: number;
}
/**
 * Converter configuration options
 */
export interface ConverterOptions {
    readonly width: number;
    readonly aspectRatioCorrection: number;
}
/**
 * Pixel data with color and position information
 */
export interface PixelData {
    readonly color: RGBColor;
    readonly x: number;
    readonly y: number;
}
/**
 * CLI arguments
 */
export interface CLIArguments {
    readonly imagePath: string;
    readonly width: number;
}
//# sourceMappingURL=index.d.ts.map