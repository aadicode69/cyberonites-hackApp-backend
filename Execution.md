# 🧠 MASTER CONTEXT PROMPT — Hackathon Management System (Post-Auth Phase)

# Backend Response Sending Rule (LOCKED)

This document defines the **single, final response contract** for all backend (Node.js / Express) APIs.
This rule is **mandatory** and must be followed everywhere.

---

## 🔒 Core Rule

**Every API response (success or failure) MUST follow this structure:**

```json
{
  "status": true | false,
  "message": "string",
  "data": {} | null
}
```

There are **NO exceptions**.

---

## ❌ What Is NOT Allowed

* ❌ HTTP status codes (`res.status(400/404/500)`)
* ❌ `throw new Error()`
* ❌ `next(err)`
* ❌ `AppError` or custom error classes
* ❌ `error.middleware.js`
* ❌ Different response formats for different APIs
* ❌ Sending only `console.log` without response

---

## ✅ What IS Allowed

* ✅ Always respond using `res.json()`
* ✅ Errors must be returned in the response body
* ✅ Frontend should rely **only** on `status` and `message`

---

## 🧱 Meaning of Fields

### `status`

* `true`  → operation successful
* `false` → any type of error (validation, auth, db, logic)

### `message`

* Human‑readable string
* Must explain **exactly what happened**
* Frontend will display this message directly

### `data`

* Contains payload **only on success**
* Must be `null` on failure

---

## 📌 Examples

### ✅ Success Response

```json
{
  "status": true,
  "message": "Login successful",
  "data": {
    "accessToken": "...",
    "refreshToken": "..."
  }
}
```

### ❌ Error Response (Validation)

```json
{
  "status": false,
  "message": "Email and password are required",
  "data": null
}
```

### ❌ Error Response (Auth / Logic / DB)

```json
{
  "status": false,
  "message": "Invalid credentials",
  "data": null
}
```

---

## 🧠 Layer Responsibilities

### Service Layer

* ❌ Must NOT send response
* ❌ Must NOT throw errors
* ✅ Must return:

```js
{ ok: true|false, message: string, data: any|null }
```

Knowing that controller will map it to API response.

---

### Controller Layer

* ✅ Calls service
* ✅ Converts service result to API response

```js
sendResponse(res, result.ok, result.message, result.data);
```

### Middleware

* ❌ Must NOT throw
* ❌ Must NOT call `next(err)`
* ✅ Must directly return response when blocked

Frontend must:

* ❌ NOT check HTTP status codes
* ❌ NOT create its own error messages
* ✅ Show backend `message` directly
* ✅ Use only `status` to decide success/failure

Any API that does not follow this structure is considered **buggy** and must be refactored.

**Status: FINAL · APPROVED · DO NOT CHANGE**

## Project Context
You are assisting in building a **Hackathon Management Backend System**.

### Stack (LOCKED)
- Backend: Node.js + Express
- Database: MySQL
- ORM: Prisma
- Auth: JWT (access + refresh) — already implemented
- Roles: SUPER_ADMIN, ADMIN, VOLUNTEER, JUDGE, TEAM_LEADER, PARTICIPANT
- Mobile-first app (Flutter frontend)
- Backend is the **single source of truth**
- RBAC enforced strictly on backend
- Clean API responses (no console logging for user-facing errors)

### Auth Status (ALREADY DONE)
- Registration
- Email verification (with redirect)
- Login
- Refresh token
- Logout
- Force logout (Admin/Super Admin)
- Default role on registration: PARTICIPANT
- Role escalation only via admin/super-admin APIs

---

## 🎯 CURRENT DEVELOPMENT SCOPE
We are now implementing **hackathon-specific functionality** after authentication.

---

## 🔹 PHASE 1 — Team Formation (Participant Flow)

### Goals
After successful login:
- If user role = PARTICIPANT, they can:
  - Create a team
  - Join an existing team
- A participant can belong to **only one team**
- Team creator automatically becomes:
  - TEAM_LEADER

### Features to Implement
- Create Team API
- Join Team API (via invite code / team code)
- Team capacity validation
- Prevent multiple team membership
- Team state management (active / disqualified)

---

## 🔹 PHASE 2 — Problem Statements (Admin-Controlled)

### Goals
- Admins release problem statements
- Until release, users see **“Coming Soon”**

### Design Rules
- Problem statements stored as:
  - JSON file
- Admin controls:
  - Release / unrelease
- Teams can:
  - View only after release
  - Select **one** problem statement
  - Selection locked after deadline

### Features to Implement
- Problem Statement schema
- Admin release toggle
- Team ↔ Problem Statement mapping
- Read-only access for participants

---

## 🔹 PHASE 3 — Hackathon Timeline & Phases

### Goals
- Show full hackathon timeline
- Indicate which phase is currently active

### Example Phases
- Registration
- Team Formation
- Problem Statement Selection
- Round 1 Submission
- Shortlisting
- Final Submission
- Results

### Design Rules
- Timeline controlled by Admin/Super Admin
- Only one phase active at a time
- Backend enforces phase-based access

### Features to Implement
- Timeline schema
- Current phase flag
- Middleware to allow/block actions based on phase

---

## 🔹 PHASE 4 — Submissions & Evaluation

### Goals
- Team Leader uploads PPT / submissions
- Admins & Super Admins can:
  - View submissions
  - Shortlist teams
  - Disqualify teams

### Features to Implement
- Submission schema
- Team-leader-only submission
- Admin shortlisting flag
- Round-based disqualification

---

## 🔹 PHASE 5 — Team Dashboard & Scoring

### Goals
- Each team has a **private dashboard**
- Dashboard shows:
  - Selected problem statement
  - Current round
  - Scores per round
  - Team status (active / shortlisted / disqualified)

### Design Rules
- Scores editable only by Admin / Judge
- Teams have read-only access
- Round-wise scoring system

---

## 🔹 PHASE 6 — Announcements System

### Goals
- Admins & Super Admins can create announcements
- Announcements:
  - Visible to all users
  - Stored in DB
  - Trigger email notification to all users

### Features to Implement
- Announcement CRUD (admin-only)
- Announcement feed API
- Email broadcast integration

---

## 🔹 PHASE 7 — Queries & Support System

### Goals
- Participants & Team Leaders can raise queries
- Queries visible to:
  - Volunteers
  - Admins
  - Super Admins
- Volunteers can respond
- Escalation to higher roles allowed

### Features to Implement
- Query creation
- Query threading / replies
- Role-based visibility
- Status tracking (open / resolved)

---

## 🔹 PHASE 8 — Confidential Disqualification (Critical)

### Goals
- Admins & Super Admins can:
  - Disqualify a team for the **entire event**
- This decision is:
  - Confidential
  - Not publicly announced
  - Strictly enforced

### Design Rules
- Disqualified teams:
  - Cannot submit
  - Cannot progress
  - Dashboard reflects disqualification
- Action recorded internally (audit log)

---

## 🔐 GLOBAL RULES (NON-NEGOTIABLE)

- Backend validates everything
- Frontend is never trusted
- RBAC enforced on every route
- Phase-based access control mandatory
- No auto role escalation
- Clean, user-facing API responses only

---

## 📌 DEVELOPMENT STYLE GUIDELINES

When implementing any feature:
1. Design Prisma schema
2. Define API contracts (routes, methods, roles)
3. Apply RBAC & phase enforcement
4. Handle edge cases
5. No UI code
6. No auth rework unless explicitly asked

---

## 🚀 CURRENT STARTING POINT
We will begin from **PHASE 1 — Team Formation**, unless stated otherwise.

---

### 🔑 Instruction to Assistant
Assume this **entire context is already known**.
Do NOT re-explain authentication or setup.
Focus strictly on **schemas, APIs, and execution steps**.
