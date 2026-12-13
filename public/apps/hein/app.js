'use strict';

const form = document.querySelector('#calculator');
const result = document.querySelector('#result');
const fields = ['goal', 'current', 'monthly'];
const inputs = Object.fromEntries(fields.map(name => [name, document.getElementById(name)]));
const labels = { goal: 'ရည်မှန်းချက်ငွေ', current: 'လက်ရှိစုငွေ', monthly: 'လစဉ်စုငွေ' };
const storageKey = 'hein.inputs';

function showResult(text, calculated = false) {
  result.textContent = text;
  result.classList.toggle('calculated', calculated);
}

function clearError(name) {
  inputs[name].removeAttribute('aria-invalid');
  const error = document.getElementById(`${name}-error`);
  error.textContent = '';
  error.hidden = true;
}

function calculate(focusError = false) {
  const values = {};
  let firstInvalid;
  for (const name of fields) {
    clearError(name);
    const raw = inputs[name].value.trim();
    const value = Number(raw);
    let message = '';
    if (raw === '') message = `${labels[name]} ဖြည့်ပါ။`;
    else if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) || !Number.isFinite(value)) {
      message = 'အနုတ်မဟုတ်တဲ့ ဂဏန်းတန်ဖိုး ဖြည့်ပါ။';
    } else if (name !== 'current' && value <= 0) message = '0 ထက်ကြီးတဲ့ ငွေပမာဏ ဖြည့်ပါ။';
    if (message) {
      inputs[name].setAttribute('aria-invalid', 'true');
      const error = document.getElementById(`${name}-error`);
      error.textContent = message;
      error.hidden = false;
      firstInvalid ??= name;
    }
    values[name] = value;
  }
  if (firstInvalid) {
    showResult('ထည့်ထားတဲ့ အချက်အလက်တွေကို ပြင်ပေးပါ။');
    if (focusError) inputs[firstInvalid].focus();
    return;
  }
  const months = Math.ceil(Math.max(0, values.goal - values.current) / values.monthly);
  if (!Number.isFinite(months)) {
    showResult('ငွေပမာဏ ကွာဟချက် အလွန်များနေပါတယ်။ တန်ဖိုးတွေကို ပြန်စစ်ပါ။');
    return;
  }
  showResult(`${months.toLocaleString('en-US', { maximumFractionDigits: 0 })} လ`, true);
}

function saveInputs() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(fields.map(name => [name, inputs[name].value]))));
  } catch {
    document.querySelector('#storage-note').hidden = false;
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  saveInputs();
  calculate(true);
});

for (const name of fields) {
  inputs[name].addEventListener('input', () => {
    clearError(name);
    showResult('အချက်အလက် ပြောင်းထားပါတယ်။ ပြန်တွက်ပါ။');
    saveInputs();
  });
}

try {
  const saved = localStorage.getItem(storageKey);
  if (saved !== null) {
    const values = JSON.parse(saved);
    for (const name of fields) {
      const value = values?.[name];
      inputs[name].value = typeof value === 'string' || typeof value === 'number' ? String(value) : '';
    }
    calculate();
  }
} catch {
  document.querySelector('#storage-note').hidden = false;
}
