Data model (what you store)

Each expense should be an object like:

id (unique string)

date (YYYY-MM-DD)

description

category (e.g. Food, Travel)

amount (number, store as pennies/cents if you want extra accuracy)

Store an array of these in localStorage.

2) MVP features (do these first)

Add expense (form)

Render list/table of expenses

Delete expense

Totals:

total spend

total by category

3) Next features

Edit expense (prefill form → save changes)

Monthly view (filter by selected month)

Export CSV

Charts (spend by category, spend over time)

Minimal HTML you need

A form: date, description, category dropdown, amount, submit

A table/list container

Summary area: total + category breakdown

Month selector dropdown (later)

Buttons: export CSV, clear all (optional)

Key JS modules (keep it clean)

loadExpenses() / saveExpenses(expenses)

addExpense(expense)

deleteExpense(id)

updateExpense(id, updatedFields)

renderExpenses(expensesToShow)

calculateTotals(expensesToShow)

groupByCategory(expensesToShow)

exportCSV(expensesToShow)

CSV export (what it should output)

Header row:
date,description,category,amount

Then one line per expense.

Charts (beginner-friendly options)

No library (simplest): create a “bar chart” using divs whose width is proportional to category totals.

Use Chart.js (easiest real charting): pie chart for categories + line chart for daily spend.

Common pitfalls to avoid

Don’t store amount as a string (convert with Number()).

Validate amount > 0 and date exists.

When editing, don’t create a new item — update by id.

Use event delegation for delete/edit buttons inside the table.