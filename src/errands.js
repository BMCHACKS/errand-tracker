import { openDb, closeDb, insertErrand, allErrands, getErrand, deleteErrandRow, setDone, findErrands, errandsByDone } from './db.js';

export function setup(filePath){
    openDb(filePath);
}

export function shutdown(){
    closeDb();
}

export function add(text){
    const clean = text.trim();
    if (clean === ''){
        return 'Errand text cannot be empty.';
    }

    const errand = insertErrand(clean);
    return 'Added #' + errand.id + ': ' + errand.text;
}

export function remove(idText){
    let id     = Number(idText);
    let errand = getErrand(id); 
    
    if (errand === undefined){
        return "No errand #" + id + ".";
    }

    deleteErrandRow(id);
    return 'Deleted #' + id + ": " + errand.text;
}

export function done(idText){
    let id     = Number(idText);
    let errand = getErrand(id);

    if (errand === undefined){
        return "No errand #" + id + ".";
    }

    if (errand.done === true) {
        return "#" + id + " is already done.";
    }

    setDone(id, true);
    return "Done #" + id + ": " + errand.text; 
}


export function search(query){
    query = query.trim().toLowerCase();

    if (query.trim() === ''){
        return "Type what to search for, for example: search rice";
    }

    let matches = findErrands(query);
    let errands = [];

    if (matches.length === 0){
        return "No errands match \"" + query + "\".";
    }

    for (const errand of matches){
        errands.push(formatErrand(errand));
    }

    errands.push(errands.length + " found");

    return errands.join("\n");
}

// errands.js: your errand tracker. You write this file, starting in module 2.
//
// cli.js calls the command functions at the bottom (add, list, search, done).
// The helpers above them do the real work, and the lab tests check them.
// Each function says what it must return. Run npm run where to see what is next.

// ---- Helpers ----

// Lab 2.10. One errand as one line.
// { id: 1, text: 'Buy rice', done: false } gives '#1 [ ] Buy rice'
// { id: 4, text: 'Pay the bill', done: true } gives '#4 [x] Pay the bill'
export function formatErrand(errand) {
    let brackets = "[ ]";
    if (errand.done) {
        brackets = "[x]";
    }
    return "#" + errand.id + " " + brackets + " " + errand.text;
}

// Lab 2.10. Every errand on its own line, then 'You have 2 errands'
// ('You have 1 errand' for one). An empty list gives 'No errands yet.'
export function formatList(list) {
    let lines = [];

    if (list.length === 0) {
        lines.push("No errands yet.");
    } else {
        for (const errand of list) {
            lines.push(formatErrand(errand));
        }
        let msg = "You have " + lines.length;
        if (lines.length === 1) {
            msg = msg + " errand";
        } else {
            msg = msg + " errands";
        }
        lines.push(msg);
    }

    return lines.join("\n");
}

// Lab 2.12. How many errands in the list are not done.
export function countOpen(list) {
    let count = 0;
    for (const errand of list) {
        if (!errand.done) {
            count++;
        }
    }
    return count;
}

export function count() {
    let errands = allErrands();
    return "Open: " + countOpen(errands) + ", done: " + (errands.length - countOpen(errands));
}

// Lab 2.12. The errands whose text contains the query, ignoring upper and
// lower case. Bring your searchErrands from chapter 2.8.
export function searchErrands(list, query) {
    let matches = [];
    for (const errand of list) {
        if (errand.text.toLowerCase().includes(query.trim().toLowerCase())) {
            matches.push(errand);
        }
    }
    return matches;
}

// ---- Commands (cli.js calls these) ----

// Lab 2.10: list('') returns formatList of every errand.
// Capstone 2: list('open') and list('done').
export function list(which) {
    which = which.trim().toLowerCase();

    if (which === "") {
        return formatList(allErrands());
    }

    if (which !== "open" && which !== "done") {
        return "Enter a valid list command!";
    }

    const matching = errandsByDone(which === "done");

    if (matching.length === 0) {
        return "No " + which + " errands.";
    }

    return formatList(matching);
}