import {DatabaseSync} from 'node:sqlite';

const db = new DatabaseSync('debreathe.db');

export default db;