const STORAGE_KEY = "daily_expense_tracker_v1";

const form = document.getElementById("expense-form");
const titleInput = document.getElementById("expense-title");
const amountInput = document.getElementById("expense-amount");
const categorySelect = document.getElementById("expense-category");
const filterButtons = document.querySelectorAll(".filter-btn");
const summaryEl = document.getElementById("expense-summary");
const listEl = document.getElementById("expense-list");

let expenses = loadExpenses();
let activeCategory = "All";

function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function getVisibleExpenses() {
  if (activeCategory === "All") return expenses;
  return expenses.filter((item) => item.category === activeCategory);
}

function formatMoney(num) {
  return Number(num || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function render() {
  const visible = getVisibleExpenses();
  listEl.innerHTML = "";

  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No expenses recorded yet. Add an item above.";
    listEl.appendChild(empty);
  } else {
    visible.forEach((item) => {
      const li = document.createElement("li");
      li.className = "expense-card";

      const left = document.createElement("div");
      left.className = "expense-main";

      const titleSpan = document.createElement("span");
      titleSpan.className = "expense-title";
      titleSpan.textContent = item.title;

      const catSpan = document.createElement("span");
      catSpan.className = "expense-tag";
      catSpan.textContent = item.category;

      left.appendChild(titleSpan);
      left.appendChild(catSpan);

      const right = document.createElement("div");
      right.className = "expense-right";

      const amountSpan = document.createElement("span");
      amountSpan.className = "expense-amount";
      amountSpan.textContent = formatMoney(item.amount);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-delete";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => deleteExpense(item.id));

      right.appendChild(amountSpan);
      right.appendChild(delBtn);

      li.appendChild(left);
      li.appendChild(right);
      listEl.appendChild(li);
    });
  }

  const total = visible.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const label = visible.length === 1 ? "item" : "items";
  summaryEl.textContent = `Total: ${formatMoney(total)} (${visible.length} ${label})`;
}

function addExpense(title, amount, category) {
  expenses.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title,
    amount,
    category,
  });
  saveExpenses();
  render();
}

function deleteExpense(id) {
  expenses = expenses.filter((item) => item.id !== id);
  saveExpenses();
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categorySelect.value;

  if (!title || Number.isNaN(amount) || amount <= 0) return;

  addExpense(title, amount, category);
  titleInput.value = "";
  amountInput.value = "";
  titleInput.focus();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});
