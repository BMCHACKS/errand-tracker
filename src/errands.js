import { ErrandStore } from "./store.js";

let store;

export function setup(filePath){
    store = new ErrandStore(filePath);
}

export function shutdown(){
    store.close();
}

export function add(text){
    const errand = store.add(text);
    return 'Added #' + errand.getId() + ': ' + errand.getText();
}

export function remove(idText){
    let id     = Number(idText);
    let errand = store.get(id);
    
    if (errand === undefined){
        return "No errand #" + id + ".";
    }

    store.remove(id);
    return 'Deleted #' + id + ": " + errand.getText();
}

export function done(idText){
    const errand = store.get(Number(idText));
    if (errand === undefined){
        return 'No errand #' + idText + '.';
    }

    errand.markDone();
    store.save(errand);
    return 'Done #' + errand.getId() + ': ' + errand.getText();
}


export function search(query){
    query = query.trim().toLowerCase();

    if (query === ''){
        return "Type what to search for, for example: search rice";
    }

    if (query.length < 2){
        return "Query must have at least 2 letters";
    }

    let matches = store.search(query);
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

export function formatErrand(errand) {
    return errand.toLine();
}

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

export function countOpen(list) {
    let count = 0;
    for (const errand of list) {
        if (!errand.isDone()) {
            count++;
        }
    }
    return count;
}

export function count() {
    let errands = store.all();
    return "Open: " + countOpen(errands) + ", done: " + (errands.length - countOpen(errands));
}

export function list(which) {
    which = which.trim().toLowerCase();

    if (which === "") {
        return formatList(store.all());
    }

    if (which !== "open" && which !== "done") {
        return "Enter a valid list command!";
    }

    const matching = store.byDone(which === "done");

    if (matching.length === 0) {
        return "No " + which + " errands.";
    }

    return formatList(matching);
}