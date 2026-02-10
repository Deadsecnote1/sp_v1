# Registration & Profile Fields – For Your Checking

Use this list to verify all fields. **Registration** is the same for every user. **Profile** has common fields plus **role-specific** sections.

---

## REGISTRATION (same for all roles, except where noted)

| # | Field name       | Type     | Reason / requirement                                      |
|---|------------------|----------|------------------------------------------------------------|
| 1 | Full Name        | Text     | Personalization in emails/dashboard                        |
| 2 | Email Address    | Email    | Primary login ID and for Email Notification System        |
| 3 | Password         | Password | Secure authentication                                      |
| 4 | Confirm Password | Password | Prevents typos                                             |
| 5 | Role Selection   | Dropdown | Scope: "Role Selection Options during signup" (Tourist, Agent, Hotel Manager, Admin) |

**Extra (required by role):**
- **Agent**: NIC Number (required), NIC Image upload (required)
- **Hotel Manager**: NIC Number (required), NIC Image upload (required)

---

## PROFILE – Common (all users)

| # | Field name        | Type     | Reason / requirement                          |
|---|-------------------|----------|------------------------------------------------|
| 1 | Profile Picture   | Image    | Optional; enhances personalized experience   |
| 2 | Full Name         | Text     | Identification details                        |
| 3 | Email Address     | Email    | Login ID                                      |
| 4 | Phone Number      | Text     | SMS alerts / 2FA (if added later)             |
| 5 | Preferred Language | Dropdown | Multi-language (English, Sinhala, Tamil)    |
| 6 | Current Address   | Text     | Billing and location services                 |

---

## PROFILE – Tourist only

| # | Field name           | Type   | Reason / requirement                                      |
|---|----------------------|--------|------------------------------------------------------------|
| 1 | NIC / Passport Number| Text   | Identification details; **required before payment**       |
| 2 | Billing Address      | Text   | Invoices and receipts; **required before payment**        |
| 3 | Saved Payment Methods| Mock   | Tokenized cards for Secure Payment Gateway (mock list)    |

---

## PROFILE – Agent only

| # | Field name               | Type   | Reason / requirement                                |
|---|--------------------------|--------|------------------------------------------------------|
| 0 | NIC Number               | Text   | Identification / verification                        |
| 1 | Business / Company Name  | Text   | Agents manage business profiles                      |
| 2 | Business Registration No.| Text   | Admin verification (Approve/Reject agent)           |
| 3 | Contact Email for Bookings | Email | May differ from login email                         |

---

## PROFILE – Hotel Manager only

| # | Field name | Type | Reason / requirement |
|---|------------|------|----------------------|
| 1 | NIC Number | Text | Identification / verification |

---

## PROFILE – Admin only

| # | Field name        | Type   | Reason / requirement                                  |
|---|-------------------|--------|--------------------------------------------------------|
| 1 | Employee ID / Admin Code | Text | Optional; track which admin performed actions in logs |

---

## Required-before-action (Tourist)

- **Payment / booking:** Tourist must have **NIC/Passport Number** and **Billing Address** filled in Profile before using Payment (or booking).  
- If not complete: show message and link to Profile to complete.

---

*If you want any field added, removed, or renamed, say which number and section.*
