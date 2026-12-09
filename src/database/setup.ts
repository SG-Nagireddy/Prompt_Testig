import db from './db';

// Initialize JSON store if not present
const data = db.readDB();
if (!data.prompts) data.prompts = [];
if (!data.prompt_versions) data.prompt_versions = [];
db.writeDB(data);

// eslint-disable-next-line no-console
console.log('JSON datastore initialized at', db.dbFile);
