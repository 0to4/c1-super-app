# AGENT.md — Daily Expense Tracker

## Purpose
This mini-app provides a clean, lightweight Daily Expense Tracker built with vanilla HTML, CSS, and JavaScript. Users can log daily expenses with an amount, title/note, and category, filter entries, delete items, and persist data automatically in localStorage.

## Guidelines for Agents & Contributors
- Keep the codebase simple, self-contained, and easy to read without heavy external dependencies.
- Maintain clear separation of concerns across index.html, style.css, and app.js.
- Always validate numeric inputs (positive numbers only) and trim text inputs before saving.
- Preserve existing localStorage data structure (daily_expense_tracker_v1) unless a schema migration is explicitly documented in spec.md.
- Keep UI layout responsive and easy to scan on both desktop and mobile screens.