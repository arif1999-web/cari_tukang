import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '../../data');
const usersPath = path.join(dataDir, 'users.json');

function ensureDataFiles() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(usersPath)) {
    fs.writeFileSync(usersPath, JSON.stringify({ users: [] }, null, 2));
  }
}

export function readUsers() {
  ensureDataFiles();
  const raw = fs.readFileSync(usersPath, 'utf-8');
  return JSON.parse(raw).users;
}

export function writeUsers(users) {
  ensureDataFiles();
  fs.writeFileSync(usersPath, JSON.stringify({ users }, null, 2));
}

