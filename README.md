# Lant — Offline Subscription, Expiry Date & Expense Organizer (iPhone & Android)

Official public documentation, dual-store download router, FAQ, and legal repository for **Lant** (`app.lant.finance`, v1.0.1) by **Colibri Labs**.

- **Website & FAQ (EN / RU)**: [https://blackpirat888.github.io/Lant/](https://blackpirat888.github.io/Lant/)
- **Dual-Store Bio Link (`/get/`)**: [https://blackpirat888.github.io/Lant/get/](https://blackpirat888.github.io/Lant/get/)
- **Google Play**: [https://play.google.com/store/apps/details?id=app.lant.finance](https://play.google.com/store/apps/details?id=app.lant.finance)

## What Lant Does (and Does Not Do)

Lant is a manual, offline-first personal organizer built around three calm tabs:
1. **Overview** — Track recurring subscriptions and bills, see monthly vs. yearly totals immediately, check safe-to-spend until payday, and test a purchase before buying.
2. **Dates** — Keep car insurance, vehicle inspection, ID/passport renewals, warranties, and trial cutoffs out of your head with local 30/14/7/3/1/0-day reminder cascades.
3. **Notepad** — Build repair, travel, and shopping estimates across 56 currencies with live running totals, on-device receipt OCR (Google ML Kit), and an optional daily evening reminder (`OFF` by default in v1.0.1).

**Lant is NOT a fit if** you want automatic bank/Plaid transaction syncing, cloud sync across multiple devices, or a shared multi-user family cloud account.

## Honest Platform Pricing (One-Time Pro, Zero Recurring Fees)

| Platform | Free Start | Always Free | One-Time Lant Pro |
|---|---|---|---|
| **iPhone (iOS)** | Permanent free starter tier (no timer): up to 3 subscriptions, 3 dates, 1 Notepad list, 1 sample OCR scan | Viewing, editing, archiving, local reminders, encrypted `.lantbackup` | **$4.99 USD** base (Apple StoreKit Non-Consumable) |
| **Android** | 7 days of full access with no card and zero auto-charge on day 8 | Viewing, editing, archiving, local reminders, encrypted `.lantbackup` | **$4.44 USD** base / **2,390 ₸** in KZ (Google Play Billing) |

## Security & Legal Links

- **Encrypted local database**: `SQLite3MultipleCiphers` with random key in **iOS Keychain** / **Android Keystore** (`allowBackup="false"`).
- **Encrypted manual backups**: `.lantbackup` protected with `PBKDF2-HMAC-SHA256` (210,000 iterations) + `AES-256-GCM`.
- **Privacy Policy (EN / RU)**: [#privacy](https://blackpirat888.github.io/Lant/#privacy) · [#privacy-ru](https://blackpirat888.github.io/Lant/#privacy-ru)
- **Terms of Use (EN / RU)**: [#terms](https://blackpirat888.github.io/Lant/#terms) · [#terms-ru](https://blackpirat888.github.io/Lant/#terms-ru)
- **Publisher & Support**: Colibri Labs (Dmitriy Popov, Uralsk, Republic of Kazakhstan) — [blackpirat888@gmail.com](mailto:blackpirat888@gmail.com)
