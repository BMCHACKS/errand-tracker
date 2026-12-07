import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { Errand } from './errand.js';

export class ErrandStore{
    #db;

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
  
    close(){
        this.#db.close();
    }

    add(text){
        const errand = new Errand(0, text);
        const result = this.#db.prepare('INSERT INTO errands (text) VALUES (?)').run(errand.getText());
        return this.#makeNewErrand(result.lastInsertRowid, errand.getText(), 0);
    }

    all(){
        const result  = this.#db.prepare('SELECT id, text, done FROM errands ORDER BY id').all();
        const errands = [];

        for (const errand of result){
            errands.push(this.#makeNewErrand(errand.id, errand.text, errand.done));
        }

        return errands;
    }

    get(id){
        const row = this.#db.prepare('SELECT id, text, done FROM errands WHERE id = ?').get(id);
        if (row === undefined){
            return undefined;
        }

        return this.#makeNewErrand(row.id, row.text, row.done);
    }

    byDone(isDone){
        let flag = 0;
        if (isDone){
            flag = 1;
        }

        const rows = this.#db.prepare('SELECT id, text, done FROM errands WHERE done = ?').all(flag);
        const list = [];
        for (const row of rows){
            list.push(this.#makeNewErrand(row.id, row.text, row.done));
        }

        return list;
    }

    search(query){
		if (query.length < 2){
			return "Query must have at least 2 letters";
		}
		
        const result  = this.#db.prepare('SELECT id, text, done FROM errands WHERE text LIKE ? ORDER BY id').all('%' + query + '%');
        const errands = [];

        for (const errand of result){
            errands.push(this.#makeNewErrand(errand.id, errand.text, errand.done));
        }

        return errands;
    }

    save(errand){
        let flag = 0;
        if (errand.isDone()){
            flag = 1;
        }

        this.#db.prepare('UPDATE errands SET done = ? WHERE id = ?').run(flag, errand.getId());
    }

    remove(id){
        this.#db.prepare('DELETE FROM errands WHERE id = ?').run(id);
    }

    #makeNewErrand(id, text, done){
        return new Errand(Number(id), text, done === 1);
    }

}