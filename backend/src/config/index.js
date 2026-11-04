import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Attempt to load .env from workspace root or backend root
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

const rawCors = (process.env.CORS_ORIGIN || '*').trim();
const parsedCors = rawCors === '*'
  ? '*'
  : rawCors.includes(',')
    ? rawCors.split(',').map(s => s.trim()).filter(Boolean)
    : rawCors;

export const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: parsedCors
};
