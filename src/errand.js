// Return the text without spaces at the ends.
// Throw new Error('Errand text cannot be empty.') if nothing is left.
// Start with String(text).trim(), so that a missing text is refused too.
export function cleanText(text) {
  const clean = String(text).trim();
  if (clean === ''){
    throw new Error('Errand text cannot be empty.'); 
  }

  return clean;
}

// This is the class from chapter 4.3. It works, but its fields are public
// and it refuses nothing. Change it in the four steps marked below.
export class Errand {
  // STEP A: declare the private fields #id, #text and #done here.
  #id;
  #text;
  #done;
  constructor(id, text, done = false) {
    // STEP B: clean the text first (it may throw), then keep the three values.
    this.#id = id;
    this.#text = cleanText(text);
    this.#done = done;
  }

  // STEP C: add getId(), getText() and isDone() here.
  getId(){
    return this.#id;
  }

  getText(){
    return this.#text;
  }

  isDone(){
    return this.#done;
  }
  // STEP D: throw new Error('#' + id + ' is already done.') if it is done already.
  markDone() {
    if (this.#done){
      throw new Error('#' + this.#id + ' is already done.');
    }
    this.#done = true;
  }

  // Keep the line the same. Change what it reads, because the fields are private now.
  toLine() {
    let tick = '[ ]';
    if (this.#done) {
      tick = '[x]';
    }
    return '#' + this.#id + ' ' + tick + ' ' + this.#text;
  }
}