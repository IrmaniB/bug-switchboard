# 🎛️ Bug Switchboard

> A React mini-store with a secret control panel that **plants bugs on purpose**, so I can prove my automated tests actually catch them.

🚧 **Status: In progress**, currently building Phase 3 (Playwright tests)

## 💡 The Idea

Most test portfolios say _"I wrote tests."_ This one asks a harder question: **do those tests actually catch bugs?**

**Plum & Co.** is a small online boutique built in React. A hidden **Bug Switchboard** can plant 12 realistic bugs, one switch at a time. My Playwright + TypeScript test suite has to catch every one, and a Python script will flip each switch, run the tests, and score the results.

![Plum & Co. store with Bug Switchboard panel open](assets/switchboard-preview.png)

## 🧪 QA Concepts Demonstrated

- Mutation-style test validation
- Boundary-value & negative testing
- State persistence & responsive viewport checks

## 🛠️ Tech Stack

| Part      | Tech                                    |
| --------- | --------------------------------------- |
| Store     | React + JavaScript (Vite)               |
| Tests     | Playwright + TypeScript _(coming soon)_ |
| Scorecard | Python _(coming soon)_                  |
| CI        | GitHub Actions _(coming soon)_          |

## 🐞 The 12 Planted Bugs

| Bug                 | What breaks                                     |
| ------------------- | ----------------------------------------------- |
| 💸 Penny Thief      | The cart total is off by one cent               |
| 🔍 Picky Search     | Search only works if the capital letters match  |
| 💲 Sorting Chaos    | Prices sort like text, so $100 comes before $12 |
| 📧 Fake Email       | Checkout accepts emails like `irmani@`          |
| 🎟️ Double Dipper    | The same discount code stacks twice             |
| 🔢 Negative Shopper | Quantities can go below zero                    |
| 🛒 Amnesia Cart     | The cart forgets everything on refresh          |
| 📱 Vanishing Button | Checkout disappears on small screens            |
| 🧾 Taxman           | Tax is charged before the discount              |
| 👻 Ghost Stock      | Sold-out items can be added to the cart         |
| 🛍️ Lazy Badge       | The cart badge counts products, not items       |
| 💯 Overstock        | You can buy more than what's in stock           |

## 🗺️ Roadmap

- [x] **Phase 1:** Build the store (products, cart, search, sort, checkout, discount codes)
- [x] **Phase 2:** Build the Bug Switchboard + plant 12 bugs
- [ ] **Phase 3:** Playwright + TypeScript test suite
- [ ] **Phase 4:** Python scorecard (_"My tests caught X of 12 bugs"_)
- [ ] **Phase 5:** GitHub Actions CI + published test report

## ▶️ Run It Locally

```bash
cd store
npm install
npm run dev
```

Then open http://localhost:5173 and click **🎛️ Switchboard** in the bottom-right corner to plant a bug 😈
