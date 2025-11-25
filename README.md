# 📸 ASCII Image Converter

Convert your images to colorful ASCII art in the terminal! This TypeScript CLI tool transforms any image into colored ASCII characters.

## ✨ Features

- 🎨 **Full Color Support** - Preserves original image colors
- ⚡ **Fast Processing** - Optimized image conversion
- 🔧 **Customizable Width** - Adjust output size to your preference
- 📦 **Type-Safe** - Built with strict TypeScript for reliability
- 🎯 **Professional Architecture** - Modular, maintainable codebase

## 📋 Prerequisites

-  Node.js (v16 or higher)
- npm or yarn

## 🚀 Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd ascii-image

# Install dependencies
npm install

# Build the project
npm run build
```

## 💻 Usage

### Development Mode

```bash
npm run dev <path-to-image> [width]
```

### Production Mode

```bash
# Build first (if not already built)
npm run build

# Run the compiled version
npm start <path-to-image> [width]
```

### Examples

```bash
# Convert with default width (200)
npm run dev images/image.png

# Convert with custom width
npm run dev images/image2.png 150

# Using built version
npm start images/image.png 100
```

## 📚 Project Structure

```
ascii-image/
├── src/
│   ├── types/
│   │   └── index.ts          # Type definitions & interfaces
│   ├── config/
│   │   └── constants.ts       # Configuration constants
│   ├── utils/
│   │   ├── color.ts           # Color processing utilities
│   │   └── error.ts           # Custom error classes
│   ├── core/
│   │   └── converter.ts       # Core conversion logic
│   └── cli.ts                 # CLI entry point
├── dist/                      # Compiled JavaScript output
├── images/                    # Sample images
├── .eslintrc.json             # ESLint configuration
├── .prettierrc                # Prettier configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies & scripts
```

## 🛠️ Development

### Available Scripts

- `npm run dev <image> [width]` - Run in development mode with ts-node
- `npm run build` - Compile TypeScript to JavaScript
- `npm start <image> [width]` - Run compiled version
- `npm run lint` - Check code quality with ESLint
- `npm run format` - Format code with Prettier
- `npm run clean` - Remove compiled output

### Code Quality

This project uses:
- **ESLint** for code linting
- **Prettier** for code formatting
- **Strict TypeScript** for type safety

Run linting and formatting:

```bash
# Check for lint errors
npm run lint

# Auto-format code
npm run format
```

## 🏗️ Architecture

The project follows a modular architecture with clear separation of concerns:

- **Types (`src/types/`)** - Centralized type definitions
- **Config (`src/config/`)** - Application configuration and constants
- **Utils (`src/utils/`)** - Reusable utility functions
- **Core (`src/core/`)** - Business logic for image conversion
- **CLI (`src/cli.ts`)** - Command-line interface and user interaction

## 🔧 Configuration

### Default Settings

- **Width**: 200 characters (adjustable via CLI argument)
- **Aspect Ratio Correction**: 0.5 (to account for character height)
- **ASCII Character Set**: `@#9876543210?!abc;;+=-,._ ` (darkest to lightest)

### Customization

Edit `src/config/constants.ts` to modify default settings:

```typescript
export const DEFAULT_CONFIG = {
  WIDTH: 200,
  ASPECT_RATIO_CORRECTION: 0.5,
} as const;

export const ASCII_CHARS = "@#9876543210?!abc;;+=-,._ " as const;
```

## 📝 Type Safety

This project uses strict TypeScript configuration with:
- `strict: true`
- `noImplicitAny: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- Custom interfaces for all data structures

## 🐛 Error Handling

Custom error classes provide clear error messages:

- `ValidationError` - Input validation failures
- `ImageProcessingError` - Image processing failures
- `FileError` - File system errors

## 📄 License

ISC

## 🤝 Contributing

Contributions are welcome! Please follow the existing code style and ensure all tests pass.

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

Made with ❤️ using TypeScript
