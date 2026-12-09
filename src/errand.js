export function cleanText(text) {
  const clean = String(text).trim();
  if (clean === ''){
    throw new Error('Errand text cannot be empty.'); 
  }
  return clean;
}

export class Errand {
  #id;
  #text;
  #done;
  
  constructor(id, text, done = false) {
    this.#id = id;
    this.#text = cleanText(text);
    this.#done = done;
  }

  getId(){
    return this.#id;
  }

  getText(){
    return this.#text;
  }

  isDone(){
    return this.#done;
  }

  rename(newText) {
    this.#text = cleanText(newText);
  }

  markDone() {
    if (this.#done){
      throw new Error('#' + this.#id + ' is already done.');
    }
    this.#done = true;
  }

  
  toLine() {
    let tick = '[ ]';
    if (this.#done) {
      tick = '[x]';
    }
    return '#' + this.#id + ' ' + tick + ' ' + this.#text;
  }
}