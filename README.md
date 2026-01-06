**Expenses Tracker**

A simple expense tracking web application built with HTML, CSS, and JavaScript. Track your spending, set budgets by category, and view monthly summaries.

**Live Demo** 

https://vanitk1.github.io/Expense-Tracker/

**Features**

Add expenses — Log expenses with description, amount, category, and date

Delete expenses — Remove expenses you no longer need

Category tracking — Organise expenses into Food, Transport, Bills, Entertainment, Shopping, and Other

Budget management — Set monthly budgets for each category

Progress bars — Visual indicators showing how much of each budget you've used

Month filtering — View expenses for specific months

Category/time filtering — Filter by category or time period (last 7 days, 30 days, all time)

Summary cards — Quick overview of total spent, budget remaining, transaction count, and biggest expense

Monthly summary — Breakdown of spending by category

Data persistence — All data saved to localStorage (persists after browser refresh)

**Technologies**

HTML5
CSS3
JavaScript (ES6+)
localStorage for data persistence

**How to use**

Open the app — Open index.html in your browser

Add an expense:

Fill in the description (e.g. "Groceries")
Enter the amount
Select a category
Pick a date
Click "Add expense"

View expenses — Your expenses appear in the "Recent expenses" list

Filter expenses:

Use the month dropdown in the header to view different months
Use the category and time filters above the expense list

Edit budgets:

Click "Edit budgets" in the sidebar
Adjust the budget for each category
Click "Save"

Delete an expense — Click the × button on any expense item

Data storage:

All data is stored in your browser's localStorage:

expenses — Array of all expense objects
budgets — Object containing budget amounts per category

Data persists between sessions but is specific to your browser. Clearing browser data will remove all expenses.

