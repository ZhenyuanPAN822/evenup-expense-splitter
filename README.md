<div align="center">

# 💸 EvenUp

**Split shared expenses with friends — see who owes whom and settle up in the fewest payments.**

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen?style=for-the-badge)](https://zhenyuanpan822.github.io/evenup-expense-splitter/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

[**🚀 Live Demo**](https://zhenyuanpan822.github.io/evenup-expense-splitter/) · [Features](#-features) · [How it works](#-how-it-works)

</div>

---

## 🧭 The problem

Trips, flatmates, group dinners — someone always fronts the money, and untangling "who owes whom" turns into messy math and awkward reminders. Existing apps want an account before you can even add a coffee.

## 💡 What EvenUp does

Add your group, log who paid for what (and who it's split between), and EvenUp instantly shows each person's balance **and the minimum set of payments to settle up**. No sign-up — your group lives in your browser.

![EvenUp screenshot](docs/assets/screenshot.png)

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 👥 | **Groups & people** | Add a group and members in seconds |
| 🧾 | **Flexible expenses** | Who paid, how much, and split between any subset of people |
| ⚖️ | **Live balances** | Everyone's net position updates instantly (gets back / owes) |
| 🔗 | **Minimal settle-up** | A debt-simplification algorithm computes the *fewest* payments to clear all debts |
| 🔒 | **Local-first** | All data in `localStorage` — private, instant, no account |

## 🏗️ How it works

The core is a small expense engine (`src/lib.js`): the **balance pass** credits payers and debits each split share, then a **greedy debt-simplification algorithm** matches the largest creditor with the largest debtor repeatedly — minimising the number of settle-up transactions.

```mermaid
flowchart LR
    A[Expenses<br/>who paid · split] --> B[Balance pass<br/>net per person]
    B --> C[Debt simplification<br/>greedy match]
    C --> D[Minimal settle-up<br/>who pays whom]
```

## 🛠️ Tech stack

React 19 · Vite 8 · Tailwind CSS 3 · a hand-written settle-up engine · localStorage · deployed static on GitHub Pages.

## 🚀 Quick start

```bash
git clone https://github.com/ZhenyuanPAN822/evenup-expense-splitter.git
cd evenup-expense-splitter
npm install && npm run dev
```

> The live demo preloads a sample "Goa Trip" group so you can see balances + settle-up immediately.

## 📄 License

MIT — see [LICENSE](LICENSE).
