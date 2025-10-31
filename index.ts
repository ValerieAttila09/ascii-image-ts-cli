#!/usr/bin/env ts-node

import { Jimp } from 'jimp';
// @ts-ignore: chalk is ESM-only in v5+
import chalk from 'chalk';

const asciiChars = "@#9876543210?!abc;;+=-,._ ";

const getAsciiChar = (brightness: number) => {
  const index = Math.floor((brightness / 255) * (asciiChars.length - 1));
  return asciiChars[index];
}

const imageToAscii = async (imagePath: string, width: number = 200) => {
  try {
    const image = await Jimp.read(imagePath);
    const aspectRatio = image.bitmap.height / image.bitmap.width;
    const height = Math.floor(width * aspectRatio * 0.5);

    image.resize({ w: width, h: height });

    let ascii = "";

    for (let y = 0; y < image.bitmap.height; y++) {
      for (let x = 0; x < image.bitmap.width; x++) {
        const pixelColor = image.getPixelColor(x, y);
        const r = (pixelColor >> 24) & 0xff;
        const g = (pixelColor >> 16) & 0xff;
        const b = (pixelColor >> 8) & 0xff;
        const brightness = (r + g + b) / 3;
        const char = getAsciiChar(brightness);
        
        ascii += chalk.rgb(r, g, b)(char);
      }
      ascii += "\n";
    }
    console.log(ascii);
  } catch (err) {
    console.error(chalk.red("Gagal membaca gambar : "), err);
  }
}

const imagePath = process.argv[2];
const width = parseInt(process.argv[3] as string) || 200 as number;

if (!imagePath) {
  console.log("Gunakan ts-node index.ts <path-gambar> [lebar]");
  process.exit();
}

imageToAscii(imagePath, width);