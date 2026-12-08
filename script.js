const form = document.getElementById("transactionForm");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const errorMessage = document.getElementById("errorMessage");

let transactions = [];

try {
    transactions = JSON.parse(
        localStorage.getItem("pennyTransactions")
    ) || [];
} catch (error) {
    transactions = [];
}

date.value = new Date().toLocaleDateString("en-CA");

function saveData() {
    localStorage.setItem(
        "pennyTransactions",
        JSON.stringify(transactions)
    );
}

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function(item) {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

    });

    document.getElementById("totalIncome").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("totalExpense").textContent =
        "₹" + expense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + (income - expense).toFixed(2);
}

function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty">No transactions yet!</p>';
        updateSummary();
        return;
    }

    transactions.forEach(function(item, index) {

        const div = document.createElement("div");

        div.className = "transaction";

        if (item.type === "expense") {
            div.classList.add("expense-item");
        }

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = item.description;

        const info = document.createElement("p");
        info.textContent =
            item.category + " | " + item.date;

        details.append(title, info);

        const right = document.createElement("div");

        const money = document.createElement("strong");

        money.textContent =
            (item.type === "income" ? "+" : "-") +
            "₹" + item.amount.toFixed(2);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(index);
        });

        right.append(money, deleteButton);

        div.append(details, right);

        transactionList.appendChild(div);

    });

    updateSummary();
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredDescription = description.value.trim();
    const enteredAmount = Number(amount.value);

    errorMessage.textContent = "";

    if (enteredDescription === "") {
        errorMessage.textContent =
            "Please enter a description.";
        return;
    }

    if (!Number.isFinite(enteredAmount) || enteredAmount <= 0) {
        errorMessage.textContent =
            "Please enter a valid positive amount.";
        return;
    }

    if (!date.value) {
        errorMessage.textContent =
            "Please select a date.";
        return;
    }

    const transaction = {

        description: enteredDescription,
        amount: enteredAmount,
        type: type.value,
        category: category.value,
        date: date.value

    };

    transactions.push(transaction);

    saveData();

    displayTransactions();

    form.reset();

    date.value = new Date().toLocaleDateString("en-CA");

    errorMessage.textContent = "Transaction added successfully!";

});

function deleteTransaction(index) {

    transactions.splice(index, 1);

    saveData();

    displayTransactions();

}

displayTransactions();