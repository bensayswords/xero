#!/usr/bin/env node

import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Import and run the main CLI (pathToFileURL required for Windows absolute paths in ESM)
import(pathToFileURL(join(__dirname, '..', 'src', 'index.js')).href);
