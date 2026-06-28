# Expense Tracker CLI

This is a project from Roadmap.sh: https://roadmap.sh/projects/expense-tracker

A simple command-line expense tracker application built with Node.js that allows you to manage your expenses directly from the terminal.

## Features

- **Add Expenses**: Add new expenses with description and amount
- **List Expenses**: View all your expenses with their details
- **Update Expenses**: Modify existing expense descriptions or amounts
- **Delete Expenses**: Remove expenses by ID
- **Summary Reports**: View total expenses with optional monthly filtering

## Installation

1. Make sure you have Node.js installed (v12 or higher)
2. Clone this repository
3. Navigate to the project directory
4. Install dependencies (if any)

## Usage

### Add an Expense
```bash
node index.js add --description "Lunch" --amount 15.50
```

### List All Expenses
```bash
node index.js list
```

### Update an Expense
```bash
node index.js update --id 1 --description "Updated description" --amount 25.00
```

### Delete an Expense
```bash
node index.js delete --id 1
```

### View Total Expenses Summary
```bash
node index.js summary
```

### View Monthly Expenses Summary
```bash
node index.js summary --month 1  # January
node index.js summary --month 6  # June
node index.js summary --month 12 # December
```

## Command Options

| Command | Option | Description |
|---------|--------|-------------|
| `add` | `--description` | Description of the expense |
| `add` | `--amount` | Amount of the expense (must be a number) |
| `update` | `--id` | ID of the expense to update |
| `update` | `--description` | New description (optional) |
| `update` | `--amount` | New amount (optional, must be a number) |
| `delete` | `--id` | ID of the expense to delete |
| `summary` | `--month` | Month number (1-12) to filter expenses |

## Data Storage

Expenses are stored in a JSON file named `expenses.json` in the project root directory. Each expense entry contains:

- `id`: Unique identifier (auto-incremented)
- `description`: Description of the expense
- `amount`: The expense amount
- `date`: Date and time when the expense was created

## Example Workflow

1. Add some expenses:
```bash
node index.js add --description "Coffee" --amount 4.50
node index.js add --description "Lunch" --amount 15.00
node index.js add --description "Dinner" --amount 25.50
```

2. List all expenses:
```bash
node index.js list
```

3. View total summary:
```bash
node index.js summary
```

4. View expenses for a specific month:
```bash
node index.js summary --month 1  # January
```

5. Update an expense:
```bash
node index.js update --id 1 --description "Morning Coffee" --amount 5.00
```

6. Delete an expense:
```bash
node index.js delete --id 2
```

## Error Handling

The application includes error handling for:

- Invalid amount values (must be numbers)
- Missing required flags
- Invalid month numbers (must be between 1-12)
- Expenses not found by ID
- Empty expense lists

## Dependencies

- Node.js (v12 or higher)
- No external npm dependencies (uses built-in Node.js modules only)

## License

ISC
