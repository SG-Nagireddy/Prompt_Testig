import fs from 'fs';
import path from 'path';

const dataDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
const dbFile = process.env.DB_PATH || path.join(dataDir, 'dev.json');

function readDB(): any {
	if (!fs.existsSync(dbFile)) return { prompts: [], prompt_versions: [] };
	const raw = fs.readFileSync(dbFile, 'utf-8');
	try {
		return JSON.parse(raw);
	} catch (e) {
		return { prompts: [], prompt_versions: [] };
	}
}

function writeDB(data: any) {
	fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), 'utf-8');
}

const db = { readDB, writeDB, dbFile };

export default db;
