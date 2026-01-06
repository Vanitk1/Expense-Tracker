const monthsSelector = document.querySelector("#month-selector");

const totalSpent = document.querySelector("#total-spent");
const budgetRemaining = document.querySelector("#budget-remaining");
const totalBudget = document.querySelector("#total-budget");
const totalTransactions = document.querySelector("#total-transactions");
const biggestExpense = document.querySelector("#biggest-expense");
const expenseName = document.querySelector("#biggest-expense-name");

const expenseForm = document.querySelector("#expense-form");
const expenseDescription = document.querySelector("#expense-description");
const expenseAmount = document.querySelector("#expense-amount");
const expenseCategory = document.querySelector("#expense-category");
const expenseDate = document.querySelector("#expense-date");

const filterCategory = document.querySelector("#filter-category");
const filterTime = document.querySelector("#filter-time");
const expenseList = document.querySelector("#expense-list");
const editButton = document.querySelector("#edit-budgets-btn");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses))
};

function addExpense(event) {
    event.preventDefault();

    const expense = {
        id: Date.now(),
        description: expenseDescription.value,
        amount: parseFloat(expenseAmount.value),
        category: expenseCategory.value,
        date: expenseDate.value
    };

    expenses.push(expense);

    saveExpenses();

    expenseForm.reset();

    renderExpenses();

    updateSummary();

    updateCategorySummary();
};

expenseForm.addEventListener("submit", addExpense);

function getCategoryById(category) {
    const emojis = {
        food: "🍔",
        transport: "🚌",
        bills: "📄",
        entertainment: "🎬",
        shopping: "🛍️",
        others: "📦"
    };
    return emojis[category] || "📦";
};

function formatDate(cleanerDate) {
    const date = new Date(cleanerDate)

    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
};


function renderExpenses() {

    expenseList.innerHTML = "";

    const filteredExpenses = getFilteredExpenses()

    if(filteredExpenses.length === 0) {
        expenseList.innerHTML = '<p class="no-expenses">No expenses yet. Add one above!</p>';
        return;
    }

    filteredExpenses.forEach(expense => {
        const expenseItem = document.createElement("div")
        expenseItem.classList.add("expense-item")
        expenseItem.innerHTML = `<div class="expense-left">
        <div class="expense-icon icon-${expense.category}">${getCategoryById(expense.category)}</div>
        <div class="expense-details"><h4>${expense.description}</h4><span>${formatDate(expense.date)}</span>
        </div>
        </div>
        <div class="expense-right">
        <span class="category-tag tag-${expense.category}">${expense.category}</span>
        <span class="expense-amount">-£${expense.amount.toFixed(2)}</span>
        <button class="delete-btn" data-id="${expense.id}">×</button>
        </div>`;
        
        expenseList.appendChild(expenseItem);
    })
};



function deleteExpense(id) {
   expenses = expenses.filter(expense => expense.id !== id)

    saveExpenses();

    renderExpenses();

    updateSummary();
    
    updateCategorySummary();
};

expenseList.addEventListener("click", (event) => {
    if(event.target.classList.contains("delete-btn")) {
        const id = parseInt(event.target.dataset.id)
        deleteExpense(id)
    }
});

function updateSummary() {

    const filteredExpenses = getFilteredExpenses();

    const total = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)
    totalSpent.textContent = `£${total.toFixed(2)}`

    totalTransactions.textContent = filteredExpenses.length;

    if(filteredExpenses.length > 0) {
        const biggest = filteredExpenses.reduce((max, expense) => expense.amount > max.amount ? expense : max)
        biggestExpense.textContent = `£${biggest.amount.toFixed(2)}`
        expenseName.textContent = biggest.description
    } else {
        biggestExpense.textContent = "£0"
        expenseName.textContent = ""
    };

    const totalBudgetAmount = getTotalBudgets();
    const remaining = totalBudgetAmount - total;

    totalBudget.textContent = `£${totalBudgetAmount}`
    budgetRemaining.textContent = `£${remaining.toFixed(2)}`

};

function getSelectedMonth() {
    const monthIndex = parseInt(monthsSelector.value)
    const year = 2026
    return {month: monthIndex, year: year}
};

function getFilteredExpenses() {
    const { month, year } = getSelectedMonth();
    const selectedCategory = filterCategory.value;
    const selectedTime = filterTime.value;

    return expenses.filter(expense => {
        const expenseDate = new Date(expense.date)
        const today = new Date();
        const matchesMonth = expenseDate.getMonth() === month && expenseDate.getFullYear() === year;
        
        const matchesCategory = selectedCategory === "all" || expense.category === selectedCategory;
        
        let matchesTime = true;
        if (selectedTime === "week") {
            const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
            matchesTime = expenseDate >= weekAgo;
        } else if (selectedTime === "30days") {
            const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
            matchesTime = expenseDate >= thirtyDaysAgo;
        } else if (selectedTime === "all") {
            matchesTime = true;
        }
        
        if (selectedTime === "all") {
            return matchesCategory;
        }
        
        return matchesMonth && matchesCategory && matchesTime;
    });

};

monthsSelector.addEventListener("change", () => {
    renderExpenses();
    updateSummary();
    updateCategorySummary();
});

filterCategory.addEventListener("change", () => {
    renderExpenses();
    updateSummary();
    updateCategorySummary();
});

filterTime.addEventListener("change", () => {
    renderExpenses();
    updateSummary();
    updateCategorySummary();
});


let budgets = JSON.parse(localStorage.getItem("budgets")) || {
    food: 300,
    transport: 150,
    bills: 200,
    entertainment: 100,
    shopping: 150,
    others: 100
};

function saveBudgets() {
    localStorage.setItem("budgets", JSON.stringify(budgets))
};

function getTotalBudgets() {
    return Object.values(budgets).reduce((sum, amount) => sum + amount, 0)
};

function updateCategorySummary() {

    const filteredExpenses = getFilteredExpenses();

    let categoryTotal = {
        food: 0,
        transport: 0,
        bills: 0,
        entertainment: 0,
        shopping: 0,
        others: 0
    }

    filteredExpenses.forEach(expense => {
        if(categoryTotal.hasOwnProperty(expense.category)) {
            categoryTotal[expense.category] += expense.amount
        }
    })

    document.querySelector("#summary-food").textContent = `£${categoryTotal.food.toFixed(2)}`;
    document.querySelector("#summary-transport").textContent = `£${categoryTotal.transport.toFixed(2)}`;
    document.querySelector("#summary-bills").textContent = `£${categoryTotal.bills.toFixed(2)}`;
    document.querySelector("#summary-entertainment").textContent = `£${categoryTotal.entertainment.toFixed(2)}`;
    document.querySelector("#summary-shopping").textContent = `£${categoryTotal.shopping.toFixed(2)}`;
    document.querySelector("#summary-others").textContent = `£${categoryTotal.others.toFixed(2)}`;

    const total = Object.values(categoryTotal).reduce((sum, amount) => sum + amount, 0);
    document.querySelector("#summary-total").textContent = `£${total.toFixed(2)}`;

    const categories = ["food", "transport", "bills", "entertainment", "shopping", "others"];

    categories.forEach(category => {
        const budgetItem = document.querySelector(`.budget-item[data-category="${category}"]`);

        if (budgetItem) {
            const spent = categoryTotal[category];
            const budget = budgets[category];
            const percentage = Math.min((spent / budget) * 100, 100);
            
            budgetItem.querySelector(".budget-amounts").textContent = `£${spent.toFixed(2)} / £${budget}`;
            
            const progressFill = budgetItem.querySelector(".progress-fill");
            progressFill.style.width = `${percentage}%`;
            
            progressFill.className = "progress-fill";
            if (percentage >= 90) {
                progressFill.classList.add("progress-red");
            } else if (percentage >= 70) {
                progressFill.classList.add("progress-yellow");
            } else {
                const colours = {
                    food: "progress-green",
                    transport: "progress-blue",
                    bills: "progress-orange",
                    entertainment: "progress-purple",
                    shopping: "progress-pink",
                    others: "progress-grey"
                };
                progressFill.classList.add(colours[category]);
            }
        }
    });

    const budgetModal = document.querySelector("#budget-modal");
    const saveBudgetsBtn = document.querySelector("#save-budgets-btn");
    const cancelBudgetsBtn = document.querySelector("#cancel-budgets-btn");

    function openBudgetModal() {
    document.querySelector("#budget-food").value = budgets.food;
    document.querySelector("#budget-transport").value = budgets.transport;
    document.querySelector("#budget-bills").value = budgets.bills;
    document.querySelector("#budget-entertainment").value = budgets.entertainment;
    document.querySelector("#budget-shopping").value = budgets.shopping;
    document.querySelector("#budget-others").value = budgets.others;
    
    budgetModal.classList.remove("hidden");
}

function closeBudgetModal() {
    budgetModal.classList.add("hidden");
}

function saveBudgetChanges() {
    budgets.food = parseFloat(document.querySelector("#budget-food").value) || 0;
    budgets.transport = parseFloat(document.querySelector("#budget-transport").value) || 0;
    budgets.bills = parseFloat(document.querySelector("#budget-bills").value) || 0;
    budgets.entertainment = parseFloat(document.querySelector("#budget-entertainment").value) || 0;
    budgets.shopping = parseFloat(document.querySelector("#budget-shopping").value) || 0;
    budgets.others = parseFloat(document.querySelector("#budget-others").value) || 0;
    
    saveBudgets();

    updateSummary();

    updateCategorySummary();
    
    closeBudgetModal();
}

editButton.addEventListener("click", openBudgetModal);
saveBudgetsBtn.addEventListener("click", saveBudgetChanges);
cancelBudgetsBtn.addEventListener("click", closeBudgetModal);

budgetModal.addEventListener("click", (event) => {
    if (event.target === budgetModal) {
        closeBudgetModal();
    }
});

};

renderExpenses();
updateSummary();
updateCategorySummary();