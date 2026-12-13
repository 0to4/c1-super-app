# spec.md — Daily Expense Tracker Specification

## Overview
A client-side web mini-app for tracking daily expenses and viewing total/category spending summaries.

## Core Features
1. Add Expense:
   - Inputs: Amount (number, > 0), Title/Description (text, required), Category (Food, Transport, Study, Bills, Other).
   - Appends new expense cards below the form and updates totals immediately.
2. Summary Metrics:
   - Displays Total Spent across matching/all entries and Item Count.
3. Category Filter:
   - Filter expenses by All, Food, Transport, Study, Bills, or Other.
4. Delete Expense:
   - Removes a selected expense item and updates localStorage and totals.
5. Persistence:
   - Saves expenses in localStorage under key daily_expense_tracker_v1.

## File Structure
- index.html — Page structure, form, filter bar, summary bar, and expense list container.
- style.css — Layout, card styling, responsive rules, and color tokens.
- app.js — State management, localStorage read/write, filtering, and DOM rendering.
- AGENT.md — Guidelines for maintaining and extending the mini-app.
- spec.md — Feature and technical specification.
- docs/notes.md — Implementation notes and usage tips.