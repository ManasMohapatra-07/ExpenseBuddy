let expenses = [];
let totalAmount = 0;

// Inputs
const categorySelect = document.getElementById("category-select");
const amountInput = document.getElementById("amount-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");

// Table
const tableBody = document.getElementById("expense-table-body");
const totalCell = document.getElementById("total-amount");

addBtn.addEventListener("click", () => {
    const category = categorySelect.value;
    const amount = Number(amountInput.value);
    const date = dateInput.value;

    if (!category || !amount || !date || amount <= 0) {
        alert("Please fill all fields correctly!");
        return;
    }

    const expense = { category, amount, date };
    expenses.push(expense);

    totalAmount += amount;
    updateTable(expense);
    totalCell.textContent = totalAmount;

    amountInput.value = "";
    dateInput.value = "";
});

// -------------------- Update Table --------------------
function updateTable(expense) {
    const row = tableBody.insertRow();

    row.innerHTML = `
        <td>${expense.category}</td>
        <td>${expense.amount}</td>
        <td>${expense.date}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    const deleteBtn = row.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
        totalAmount -= expense.amount;
        totalCell.textContent = totalAmount;

        tableBody.removeChild(row);
    });
}
