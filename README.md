## Install
```
brew install sqlite
sqlite3 --version
```

## Run 
```
node index.js
sqlite3 mydb.sqlite
```

## 🔹 Basic commands (dot-commands start with a . and don’t need ;)
```
.help → Show all available commands.

.exit or Ctrl+D → Exit the shell.

.tables → List all tables in the database.

.schema → Show the schema (CREATE statements) for all tables.

.schema users → Show the schema for a specific table (users).

.databases → Show attached databases and their file paths.
```

## 🔹 Viewing data
```
SELECT * FROM users; → Query all data from users.

.mode list → Default mode, outputs rows as comma-separated.

.mode column → Pretty-print results in aligned columns.

.headers on → Show column names in query results.
```

## 🔹 Import / Export
```
.read file.sql → Run all SQL commands from a file.

.output file.txt → Send query results to a file.

.once file.csv → Send the next query result to a CSV file.

.mode csv → Change output to CSV format.
```