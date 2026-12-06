// db.js: everything that talks to the database (module 3)
import { DatabaseSync } from 'node:sqlite';
import { Errand, cleanText } from './errand.js';
import fs from 'node:fs';
import path from 'node:path';

let db; // the one open connection; the function below shares it

// PART A, make room: the folder for the file must exist.
// PART B, open: SQLite makes the file if it is missing.
// PART C, table: make the table if it is not there yet (safe to repeat).
export function openDb(filePath){
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    db = new DatabaseSync(filePath);
    db.exec(`
        CREATE TABLE IF NOT EXISTS errands (
            id INTEGER PRIMARY KEY,
            text TEXT NOT NULL,
            done INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    `);
}

// PART D, close: let go of the file when the tracker stops.
export function closeDb(){
    if (db){
        db.close();
    }
}

// PART E, save: the text travels in the ?, never inside the SQL.
// PART F, ask what happened: the result holds the new row's id.
// PART G, give back: the errand in the shape the rest of the app uses.
export function insertErrand(text){
    const clean  = cleanText(text);
    const result = db.prepare('INSERT INTO errands (text) VALUES (?)').run(clean);
    return new Errand(Number(result.lastInsertRowid), clean);
}

function toErrand(row){
    let d = false;
    if (row.done === 1) d = true;
    return {id: row.id, text: row.text, done: d};
}

export function allErrands(){
    let errandsRows = db.prepare('SELECT id, text, done FROM errands ORDER BY id').all();
    let errands     = [];

    for (const row of errandsRows){
        errands.push(toErrand(row));
    }

    return errands;
}

// PART A, ask: one row for this id, or undefined otherwise
// PART B, if row is undefined, return undefined
// PART C, call toErrand(row) and return the errand
export function getErrand(id){
    const row = db.prepare('SELECT id, text, done FROM errands WHERE id = ?').get(id);
    if (row === undefined){
        return undefined;
    }

    return toErrand(row);
}

// PART A, delete: the id travels in the ?.
export function deleteErrandRow(id){
    db.prepare('DELETE FROM errands WHERE id = ?').run(id);
}

export function setDone(id, isDone){
    let flag = 0;
    if (isDone) flag = 1;

    db.prepare('UPDATE errands SET done = ? WHERE id = ?').run(flag, id);
}

export function findErrands(query){
    let errandsRows = db.prepare('SELECT id, text, done FROM errands WHERE text LIKE ? ORDER by id').all('%'+ query + '%');
    let errands     = [];

    for (const row of errandsRows){
        errands.push(toErrand(row));
    }

    return errands;
}

export function errandsByDone(isDone){
    let flag = 0;
    if (isDone) flag = 1;

    let errandsRows = db.prepare('SELECT id, text, done FROM errands WHERE done = ?').all(flag);
    let errands     = [];

    for (const row of errandsRows){
        errands.push(toErrand(row));
    }
    
    return errands;
}