// store.js (the start of the calss)
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { Errand, cleanText } from './errand.js';

export class ErrandStore{
    // PART A, the connection becomes a private field: noting outside the class can reach the database
    #db;

    // PART B, make the database and table: the same line as openDB, make the folder, open the file, make the table
    constructor(filePath){
        fs.mkdirSync(path.dirname(filePath), { recursive:true });
        this.#db = new DatabaseSync(filePath);
        this.#db.exec(`CREATE TABLE IF NOT EXISTS errands (
            id INTEGER PRIMARY KEY,
            text TEXT NOT NULL,
            done INTEGER NOT NULL DEFAULT 0,   
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )`);
    }

    // PART C, close DB
    close(){
        this.#db.close();
    }

    // PART D, add: clean the text ( it throws if empty), save it, give back an Errand.
    add(text){
        const clean  = cleanText(text);
        const result = this.#db.prepare('INSERT INTO errands (text) VALUES (?)').run(clean);
        return new Errand(Number(result.lastInsertRowid), clean);
    }

    all(){
        const result  = this.#db.prepare('SELECT id, text, done FROM errands ORDER BY id').all();
        const errands = [];

        for (const errand of result){
            errands.push(new Errand(Number(errand.id), errand.text, errand.done === 1));
        }

        return errands;
    }

    get(id){
        const row = this.#db.prepare('SELECT id, text, done FROM errands WHERE id = ?').get(id);
        if (row === undefined){
            return undefined;
        }

        return new Errand(row.id, row.text, row.done === 1);
    }

    byDone(isDone){
        let flag = 0;
        if (isDone){
            flag = 1;
        }

        const rows = this.#db.prepare('SELECT id, text, done FROM errands WHERE done = ?').all(flag);
        const list = [];
        for (const row of rows){
            list.push(new Errand(row.id, row.text, row.done === 1));
        }

        return list;
    }

    search(query){
        const result  = this.#db.prepare('SELECT id, text, done FROM errands WHERE text LIKE ? ORDER BY id').all('%' + query + '%');
        const errands = [];

        for (const errand of result){
            errands.push(new Errand(errand.id, errand.text, errand.done === 1));
        }

        return errands;
    }

    save(errand){
        let flag = 0
        if (errand.isDone()){
            flag = 1;
        }

        this.#db.prepare('UPDATE errands SET done = ? WHERE id = ?').run(flag, errand.getId());
    }

    remove(id){
        this.#db.prepare('DELETE FROM errands WHERE id = ?').run(id);
    }
}

