import Database from 'better-sqlite3';
import path from 'path';

const db = new Database(path.join(__dirname, '../../data/antrian.db'));
db.pragma('journal_mode = WAL');

process.on('exit', () => db.close());
process.on('SIGINT', () => process.exit(128 + 2));

export default db;
