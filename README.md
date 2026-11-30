# Student Budget

A small browser-based expense tracker built for the CISE group assessment. The project topic was chosen by the team from the assignment's suggested topics. This repository contains the working prototype from Assignment 1, the Assignment 2 increment, and the evidence used in the evaluation report.

![Student Budget dashboard](docs/images/dashboard-desktop.png)

## Fixed submission

- **Release:** [v2.0.0](https://github.com/Guo7753/student-budget-app/releases/tag/v2.0.0), merge commit `5e762b9`.
- **Run locally:** `npm start` (serves http://127.0.0.1:8000, no dependencies or build step).
- **Tests:** `npm test` runs 22 automated tests on Node 18 or later; the GitHub Actions "Tests" workflow runs the same command on every push and pull request.
- **Performance scenario:** `node tools/calc-benchmark.mjs` prints the calculation-layer timings reported in the evaluation report.
- **Evidence:** [docs/assignment-2-evidence-index.md](docs/assignment-2-evidence-index.md) links the requirements, reviewed pull requests, test and CI results, iteration records and measurements. The evaluation report source is [docs/assignment-2-report.md](docs/assignment-2-report.md).
- **Generative AI:** the course permits AI assistance with disclosure. The team used AI assistance for drafting code and text and remains responsible for the submitted content; the verification path is recorded in the evidence index and the report appendix.

The application has two pages, with a sticky top bar that carries the page tabs and a single expense/income switch:

- **Data** - choose the month from a calendar picker, review the four summary cards and the monthly bar, add an expense or an income, set or clear the budget, and browse the month's records.
- **Insights** - the daily trend, the budget pace (or income-versus-spending comparison), a category-share donut for spending, and a separate donut for income sources. The income view tints this page as well, so the active view is obvious on both pages.

The switch in the sticky top bar controls both pages. In expense view the cards and charts describe spending and budget; in income view they describe income, spending against income, and savings, and the page tint changes. Selecting the monthly budget card opens a calendar coloured by the fixed daily budget (expense view) or by income days (income view), followed by the burn-down or income trend.

![Expense view](docs/images/dashboard-desktop.png)

![Income view](docs/images/dashboard-income.png)

![Expense insights](docs/images/dashboard-insights.png)

![Income insights](docs/images/dashboard-insights-income.png)

## What the application does

- Records expenses and income through one form with an **Expense / Income switch** (a sliding pill switch). Switching changes the page tint, the form colour, the category list, and the four summary cards: in income mode the cards become *Balance*, *Income this month*, *Average daily income* and *Income on this day*, and the monthly bar shows how much of this month's income has been spent.
- **Income adds to the balance only.** It never changes the monthly budget, the daily budget or the spending charts.
- Records an expense with an amount, date, category, and optional note.
- Saves repeat purchases as **quick adds** (for example a usual lunch). Quick adds are grouped into expense and income lists, sorted by amount, collapsed until opened, and **load into the form** so they can be adjusted before saving.
- Clears a month's budget with one button, leaving the starting balance untouched.
- Accepts a calculation in the amount field, such as `12+3`, or a calculator keypad; the result is previewed before saving.
- Shows the selected month's records and deletes or edits a stored record (editing keeps the same record identifier). The list shows the most recent ten entries with a control to expand the rest.
- Summarises spending with ten icon-labelled categories and a category-share donut chart, and summarises income with six income categories and its own donut chart.
- Plots a daily spending trend for the selected month, with the total spent, the average per day, the highest day, and a dashed line for the fixed daily budget.
- Compares the ideal spending pace with the actual remaining budget, and projects whether the month will finish under or over budget.
- Opens a breakdown from the monthly budget card (select the card): a calendar of the month where every day is coloured against the fixed daily budget (green within, red over, with a marker as well as colour), followed by the burn-down comparison.
- Provides expandable detail panels on the summary cards:
  - **Balance** - the balance at the end of each day, with the lowest point.
  - **Monthly remaining** - budget pace and a projection for the end of the month.
  - **Daily budget** - the `budget / days` calculation and why spending never changes it.
  - **Daily remaining** - every record for the selected day.
- Keeps a starting balance and a month-specific budget, with a budget usage indicator.
- Derives a fixed daily budget from the monthly budget and the calendar days in the month. Recording an expense changes the remaining amounts, not the daily budget.
- Keeps a starting balance and a month-specific budget, with a budget usage indicator.
- Derives a fixed daily budget from the monthly budget and the calendar days in the month. Recording an expense changes the remaining amounts, not the daily budget.

The interface is in English. Data is stored in this browser's `localStorage` only.

## Run

Install Node.js 18 or later, then clone the repository and start the local server from its root:

```
git clone https://github.com/Guo7753/student-budget-app.git
cd student-budget-app
```

Then:

```
npm start
```

Open <http://127.0.0.1:8000>. No package download is required.

## Test

```
npm test
```

This uses Node's built-in test runner; 22 tests cover validation, deletion, editing, calculator parsing, category totals, daily spending totals, balance trend, income handling, quick add presets, budget settings, calendar-day calculation, and the fixed-daily-budget rule.

## Project and evidence

| Area | Link |
| --- | --- |
| Prioritised backlog and iteration plan | [docs/backlog.md](docs/backlog.md) |
| System overview and design decisions | [docs/design.md](docs/design.md) |
| Assignment 1 evidence index | [docs/evidence-index.md](docs/evidence-index.md) |
| Assignment 1 reviewed change | [PR #2](https://github.com/Guo7753/student-budget-app/pull/2) (merged, reviewed by Li Hao) |
| Assignment 2 Iteration 1 record | [docs/assignment-2-iteration-1.md](docs/assignment-2-iteration-1.md) |
| Assignment 2 Iteration 2 record | [docs/assignment-2-iteration-2.md](docs/assignment-2-iteration-2.md) |
| Assignment 2 evidence index | [docs/assignment-2-evidence-index.md](docs/assignment-2-evidence-index.md) |
| Assignment 2 increment | [PR #11](https://github.com/Guo7753/student-budget-app/pull/11) (merged, reviewed by Li Hao) |
| Assignment 2 daily progress log | [docs/daily-progress.md](docs/daily-progress.md) |
| Review checklist | [docs/pr-review-checklist.md](docs/pr-review-checklist.md) |
| Team demonstration guide | [docs/assignment-2-team-demo.md](docs/assignment-2-team-demo.md) |
| Interface redesign for the demonstration | [PR #13](https://github.com/Guo7753/student-budget-app/pull/13) |
| Contribution statements | [docs/individual-contribution-statements.md](docs/individual-contribution-statements.md) |

## Scope and limitations

The prototype is a personal coursework application. Receipt extraction remains an optional, deferred idea and must always ask the user to confirm extracted fields before saving. Expense and income records are both supported, but the two are deliberately separate: income adds to the balance only and never changes the budget. Bank integration, payment, shared accounts and production handling of personal financial data are excluded. Browser-local storage is convenient for a short project but can be cleared and is not an appropriate production data store.

## Reuse and AI disclosure

The prototype and the planning material were prepared with AI assistance under Guo HouYang's direction, and this assistance is disclosed in the submitted reports as required by the course. The team remains responsible for the code, tests, references, and evidence. Research papers and the official Scrum Guide used in the planning discussion are listed in the reports. No third-party OCR service or reused application code is included.
