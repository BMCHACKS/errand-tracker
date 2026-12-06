# Errand tracker

A small command-line errand tracker that saves your errands in a SQLite database.

## What it does

You type commands at a prompt and the tracker keeps your list of errands between runs.

| Command | What it does |
|---------|--------------|
| `add some errand` | Adds a new errand |
| `list` | Shows all errands |
| `list open` | Shows only the errands that are not done |
| `list done` | Shows only the errands that are done |
| `done 1` | Marks errand number 1 as done |
| `delete 1` | Deletes errand number 1 |
| `search word` | Shows every errand whose text contains the word, ignoring upper and lower case |
| `count` | Shows how many errands are open and how many are done |
| `help` | Shows the list of commands |
| `quit` | Stops the program |

### Where the data lives

The errands are saved in the file `./data/errands.db`. This file is not committed to git, so every person who clones the project starts with their own empty list.

The file holds one SQLite table:

```
CREATE TABLE IF NOT EXISTS errands (
    id INTEGER PRIMARY KEY,
    text TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
)
```

- `id`: the errand's number, given automatically
- `text`: what the errand says
- `done`: `0` if it is still open, `1` if it is done
- `created_at`: when the errand was added

For example, the table can look like this:

| id | text | done | created_at |
|----|------|------|------------|
| 1  | Meet Ceo BMC_Co | 0 | 2026-11-01T09:15:00Z |
| 2  | Buy rice | 1 | 2026-11-01T10:30:00Z |
| 3  | Call QLegend | 0 | 2026-11-02T14:05:00Z |

## How the code is organised

- `src/errand.js`: the `Errand` class, which is one errand. It guards its own rules: it refuses empty text, and it refuses `markDone` on an errand that is already done.
- `src/store.js`: the `ErrandStore` class. It is the only code that talks to the database. It adds, finds, updates and deletes errands, and hands them back as `Errand` objects.
- `src/errands.js`: the commands (`add`, `list`, `done`, `search`, `count`, `remove`). Each one calls the store and returns the text to print.
- `src/cli.js`: the prompt. It reads what you type, calls the matching command in `errands.js`, and prints the result.

## A sample session

I typed:

```
$ npm start

Errand tracker. Type help to see the commands, quit to stop.
> list
#1 [ ] Meet CEO Ndure
#2 [ ] Finish Up DevXWeekend
You have 2 errands
> delete 1
Deleted #1: Meet CEO Ndure
> add Become CEO
Added #3: Become CEO
> done 2
Done #2: Finish Up DevXWeekend
> list
#2 [x] Finish Up DevXWeekend
#3 [ ] Become CEO
You have 2 errands
> search Dev
#2 [x] Finish Up DevXWeekend
1 found
> search CEO
#3 [ ] Become CEO
1 found
> quit
Bye.
```

## Tests

Run all the tests with:

```
npm test
```

My own tests check three rules:

- An errand with only spaces as its text is refused, with the message "Errand text cannot be empty."
- Marking an errand done a second time is refused, with the message "#7 is already done."
- When `add` is refused because the text is empty, the store still holds the same errands as before.

## How to run it


```
git clone https://github.com/BMCHACKS/errand-tracker.git
cd errand-tracker
npm start
```

Stop the tracker by typing `quit`.

### Start again empty

To remove all your errands and start from scratch:

1. Stop the tracker with `quit`.
2. Delete the file `./data/errands.db`.
3. Start it again with `npm start`. A fresh, empty file is created automatically.