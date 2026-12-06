# Errand tracker

A small command-line errand tracker.

**Get the code**

```
git clone https://github.com/BMCHACKS/errand-tracker.git
cd errand-tracker
```

**How to Run it**

```
npm start
```

**Features**

- add  some_errand : adds a given errand to the tracker
- list : shows all errands
  - list open : displays all open errands
  - list done : displays all done errands
- done 1 : marks the errand with that number as done
- search ___ : searches for a given keyword in all tasks, displays all tasks which include the given string
- count : displays count of done and open errands
- quit : ends the program

**Sample Run**

```
$ npm start

> errand-tracker@1.0.0 start
> node src/cli.js

Errand tracker. Type help to see the commands, quit to stop.
> add Meet CEO of BMC Co
Added #1: Meet CEO of BMC Co
> list
#1 [ ] Meet CEO of BMC Co
You have 1 errand
> add Go to design workshop on 25th nov
Added #2: Go to design workshop on 25th nov
> add Design 3D keyword with Mr. Brown
Added #3: Design 3D keyword with Mr. Brown
> list
#1 [ ] Meet CEO of BMC Co
#2 [ ] Go to design workshop on 25th nov
#3 [ ] Design 3D keyword with Mr. Brown
You have 3 errands
> done 1
Done #1: Meet CEO of BMC Co
> list
#1 [x] Meet CEO of BMC Co
#2 [ ] Go to design workshop on 25th nov
#3 [ ] Design 3D keyword with Mr. Brown
You have 3 errands
> list done
#1 [x] Meet CEO of BMC Co
You have 1 errand
> list open
#2 [ ] Go to design workshop on 25th nov
#3 [ ] Design 3D keyword with Mr. Brown
You have 2 errands
> count
Open: 2, done: 1
> quit
Bye.
```

## Where the data lives
The data lives in the file: `./data/errands.db`

The SQLite table definition:

```
CREATE TABLE IF NOT EXISTS errands (
    id INTEGER PRIMARY KEY,
    text TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
)
```

Table preview:

| id | text | done | created_at |
|----|------|------|------------|
| 1  | Meet Ceo BMC_Co | 0 | 2026-11-01T09:15:00Z |
| 2  | Buy rice | 1 | 2026-11-01T10:30:00Z |
| 3  | Call QLegend | 0 | 2026-11-02T14:05:00Z |
| 4  | Pay the bill | 1 | 2026-11-03T08:45:00Z |


## Start again empty

If you wish to remove all the data and start your errands from scratch. Then delete the following file (dont worry, it'll come back fresh after you run the program):

> ./data/errands.db

### Sample run 2

```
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

