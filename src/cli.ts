#!/usr/bin/env ts-node

/**
 * CLI entry point for ASCII image converter
 */

// @ts-ignore: chalk is ESM-only in v5+
import chalk from "chalk";
import { AsciiConverter } from "./core/converter.js";
import { ValidationError, ImageProcessingError } from "./utils/error.js";
import { ERROR_MESSAGES, DEFAULT_CONFIG } from "./config/constants.js";
import type { CLIArguments } from "./types/index.js";

/**
 * Parse and validate CLI arguments
 * @returns Validated CLI arguments
 */
function parseArguments(): CLIArguments {
    const imagePath = process.argv[2];
    const widthArg = process.argv[3];

    if (!imagePath) {
        throw new ValidationError(ERROR_MESSAGES.MISSING_IMAGE_PATH);
    }

    let width: number = DEFAULT_CONFIG.WIDTH;

    if (widthArg !== undefined) {
        const parsedWidth = parseInt(widthArg, 10);
        if (isNaN(parsedWidth) || parsedWidth <= 0) {
            throw new ValidationError(ERROR_MESSAGES.INVALID_WIDTH);
        }
        width = parsedWidth;
    }

    return { imagePath, width };
}

/**
 * Display help message
 */
function displayHelp(): void {
    console.log(chalk.cyan("\n📸 ASCII Image Converter\n"));
    console.log(chalk.white("Usage:"));
    console.log(chalk.gray("  npm run dev <path-gambar> [lebar]"));
    console.log(chalk.gray("  npm start <path-gambar> [lebar]\n"));
    console.log(chalk.white("Arguments:"));
    console.log(chalk.gray("  <path-gambar>  Path ke file gambar (required)"));
    console.log(chalk.gray("  [lebar]        Lebar output ASCII (default: 200)\n"));
    console.log(chalk.white("Examples:"));
    console.log(chalk.gray("  npm run dev images/image.png"));
    console.log(chalk.gray("  npm run dev images/image.png 150\n"));
}

/**
 * Main CLI function
 */
async function main(): Promise<void> {
    try {
        const args = parseArguments();
        const converter = new AsciiConverter(args.width);
        await converter.convertImageToAscii(args.imagePath);
    } catch (error) {
        if (error instanceof ValidationError) {
            console.error(chalk.yellow(`⚠️  ${error.message}`));
            displayHelp();
            process.exit(1);
        } else if (error instanceof ImageProcessingError) {
            console.error(chalk.red(`❌ ${ERROR_MESSAGES.IMAGE_READ_FAILED}:`), error.message);
            if (error.errorCause) {
                console.error(chalk.gray("Cause:"), error.errorCause);
            }
            process.exit(1);
        } else {
            console.error(chalk.red("❌ Unexpected error:"), error);
            process.exit(1);
        }
    }
}

// Run the CLI
main();
