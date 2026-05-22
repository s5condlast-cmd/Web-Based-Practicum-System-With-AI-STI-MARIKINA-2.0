# Detailed Page Specifications by Account
**Practicum Management System — UI & Feature Reference**
*Version 2.0 | Revised for clarity, consistency, and completeness*

---

## Table of Contents
1. [Admin Pages](#1-admin-pages)
2. [Adviser Pages](#2-adviser-pages)
3. [Student Pages](#3-student-pages)

---

## Formatting Conventions Used in This Document

- **Page Title** — The human-readable name of the page.
- **Route** — The URL path for the page (e.g., `/admin/monitoring`).
- **Purpose** — A one-sentence summary of what the page does and why it exists.
- **UI Components** — The visible elements rendered on the page.
- **Data Displayed** — The specific fields or values shown to the user.
- **Actions** — The interactive controls the user can trigger.
- **Conditions / Dependencies** — Rules that affect visibility, access, or behavior of the page or its elements.

---

## 1. ADMIN PAGES

---

### 1.1 Dashboard
**Route:** `/admin`
**Purpose:** Gives the administrator a real-time overview of system health, student compliance, and recent activity — the command center for system-wide monitoring.

**UI Components:**
- **Top KPI Cards (4):** Total Students, Active Advisers, Documents Pending Review, Overall Completion Rate (%).
- **System Pulse Chart:** A line/bar graph visualizing document submission volume over the last 30 days.
- **Quick Actions Panel:** Shortcut buttons for the most common admin tasks.
- **Recent Activity Feed:** A scrolling, chronological log of system-wide events.

**Data Displayed:**
- KPI card values pulled from the live database.
- Activity feed entries (e.g., "Alice submitted Journal #4 — 2 hours ago", "Mr. Smith approved MOA for Bob — Yesterday").

**Actions:**
- `Add New User` — Opens the Add User modal (see 1.3).
- `Upload Template` — Navigates to the Templates page (see 1.5).
- `Generate Report` — Navigates to the Reports page (see 1.7).

---

### 1.2 System Monitoring
**Route:** `/admin/monitoring`
**Purpose:** Provides a diagnostic view of institutional compliance health, flags at-risk students, surfaces adviser workload imbalances, and displays real-time security or policy breach alerts.

**UI Components:**
- **Compliance Health Bars:** Visual progress bars for each major requirement type (MOA, DTR, Journal, Evaluation).
- **At-Risk Students Table:** Students who are significantly behind on required hours.
- **Active Faculty Load Table:** All advisers and their current student counts, tagged by workload status.
- **Real-Time Alerts Panel:** System-generated critical flags.

**Data Displayed:**
- Compliance bars: requirement name, percentage complete, color-coded status (green/yellow/red).
- At-Risk table columns: Student Name, Section, Hours Rendered, Hours Deficit, Assigned Adviser.
- Faculty Load table columns: Adviser Name, Department, Student Count, Load Tag (`Optimal` / `Overloaded`).
- Alert examples: "MOA Breach Detected — 5 students exceeded the mandatory insurance filing deadline for Cycle B", "Possible duplicate submission flagged in Journal #3 for Student ID 2023-0042".

**Actions:**
- `Send Alert` (per at-risk student row) — Triggers an automated notification to the student and their adviser.
- `View System Log` — Opens the full audit trail (see 1.3 Security note).

**Conditions / Dependencies:**
- "Overloaded" tag is applied when an adviser exceeds the system-configured maximum student load (set in Settings, see 1.8).
- Real-time alerts are only generated if the Automated Alerts toggle is enabled in Settings (see 1.8).

---

### 1.3 Accounts / User Management
**Route:** `/admin/users`
**Purpose:** Central directory for creating, editing, and controlling access for all system accounts — students, advisers, and administrators.

**UI Components:**
- **Role Filter Tabs:** Switch the table view between `All`, `Students`, `Advisers`, and `Admins`.
- **Search & Filter Bar:** Search by name or ID; filter by Department or Account Status.
- **User Data Table:** The primary list of all accounts.
- **Add User Modal:** A form overlay for creating a new account.

**Data Displayed:**
- Table columns: Full Name, ID Number, Email Address, Assigned Section / Adviser, Account Status (`Active` / `Inactive` / `Suspended`), Last Login Date.

**Actions:**
- `Add User` (button) — Opens a modal with input fields: ID Number, Full Name, Role, Department. Submitting creates the account and sends a welcome/credentials email.
- Row actions (per user):
  - `Edit` — Opens an inline edit form for the user's details.
  - `Reset Password` — Sends a password reset link to the user's email.
  - `Disable Account` — Deactivates the account; the user can no longer log in. Reversible.

---

### 1.4 Documents
**Route:** `/admin/documents`
**Purpose:** Provides the administrator with a global, institution-wide audit view of all submitted documents and the decisions made on them — not for primary review, but for oversight and compliance auditing.

**UI Components:**
- **Global Document Table:** A master, paginated list of every document submission in the system.
- **Filter Bar:** Filter by Document Type, Status, Date Range, Department, or Adviser.

**Data Displayed:**
- Table columns: Document ID, Student Name, Student ID, Document Type, Submission Date, Assigned Adviser, Status (`Pending` / `Approved` / `Rejected`), AI Flag (`Clean` / `Flagged`).

**Actions:**
- `View` (per row) — Opens a read-only version of the Document Review Session, allowing the admin to audit the AI analysis and the adviser's decision without being able to alter it.

**Conditions / Dependencies:**
- Admins cannot approve or reject documents from this page. Final document decisions belong exclusively to the assigned Adviser.

---

### 1.5 Templates
**Route:** `/admin/templates`
**Purpose:** Manages the official, standardized document templates that students download when preparing their requirements, ensuring everyone uses the correct and current versions.

**UI Components:**
- **Template Library Table:** A list of all managed official forms.

**Data Displayed:**
- Table columns: Template Name (e.g., "Memorandum of Agreement — Standard Format"), File Format, Last Updated Date, Uploaded By, Active Status (`Active` / `Inactive`).

**Actions:**
- `Upload New Version` — Replaces the current template file. The old version is archived, not deleted.
- `Download` — Downloads the current active version of a template.
- `Deactivate` — Hides the template from the student portal download library. Does not delete it.

---

### 1.6 Announcements
**Route:** `/admin/announcements`
**Purpose:** Allows administrators to broadcast official notices, deadlines, and system updates to targeted groups within the system.

**UI Components:**
- **Announcement Composer:** A rich text editor for drafting the announcement body.
- **Targeting Controls:** A "Target Audience" dropdown and optional section filter.
- **Announcement History Table:** A log of all past announcements sent.

**Data Displayed:**
- History table columns: Announcement Title, Date & Time Sent, Target Audience, Sender.

**Actions:**
- Target Audience options: `All Users`, `Advisers Only`, `Students Only`, `Specific Section`.
- `Send Announcement` — Publishes the notice and triggers in-system notifications for the target group.
- `Delete` (per history row) — Removes the announcement from the history log (does not unsend it).

---

### 1.7 Reports
**Route:** `/admin/reports`
**Purpose:** Aggregates system-wide data into exportable reports for institutional review, accreditation preparation, and process improvement decision-making.

**UI Components:**
- **Summary Metrics Header:** High-level KPIs for the filtered period.
- **Department Performance Chart:** A comparative bar chart across departments or programs.
- **Critical Bottlenecks Panel:** A ranked list of which requirement types have the longest average approval time.
- **Date Range Filter:** Allows scoping all data to a specific academic period.

**Data Displayed:**
- Summary metrics: Total Active Students, Total Documents Processed, Average Review Time (days), Overall Completion Rate (%).
- Department chart: Completion rate per department (e.g., Computer Science 94%, Information Technology 88%).
- Bottlenecks: Requirement name, average days to approval (e.g., MOA Documents — 6.2 days avg).

**Actions:**
- `Export PDF` — Generates a formatted PDF report for the selected date range.
- `Export CSV` — Exports raw table data for further analysis in spreadsheet tools.

---

### 1.8 Settings
**Route:** `/admin/settings`
**Purpose:** Configures system-wide policies, academic parameters, and automated behavior rules that affect how all modules operate.

**UI Components:**
- **Academic Configuration Section**
- **System Branding Section**
- **Automated Alerts Section**
- **Security Section**

**Data Displayed / Input Fields:**
- Academic Configuration: Current Academic Year (text input), Current Semester (dropdown: 1st / 2nd / Summer), Total Required OJT Hours (numeric input, e.g., 400), Maximum Adviser Student Load (numeric input).
- System Branding: Institution Name (text input).
- Automated Alerts Toggles: Enable/disable notifications for — new document submissions, weekly progress summaries, AI validation flags, approaching MOA deadlines.
- Security: Toggle to enforce Two-Factor Authentication (2FA) for all accounts.

**Conditions / Dependencies:**
- Changes to Required OJT Hours affect the lock threshold on the Student Evaluation page (see 3.6).
- Changes to Maximum Adviser Load affect "Overloaded" tagging on the Monitoring page (see 1.2).
- Disabling Automated Alerts suppresses all system-generated notifications system-wide.

---

## 2. ADVISER PAGES

---

### 2.1 Dashboard
**Route:** `/adviser`
**Purpose:** Gives the adviser a focused, prioritized view of their own cohort's status — highlighting what needs immediate attention so they can manage their review queue efficiently.

**UI Components:**
- **KPI Cards (4):** My Total Students, Documents Pending Review, Documents Approved (this semester), Average Hours Rendered (across my students).
- **Priority Queue Table:** A sorted list of documents waiting for review, ordered by longest waiting time.
- **Class Performance Summary:** A simple visual split showing how many of the adviser's students are On Track vs. Lagging.
- **Adviser Insights Panel:** AI-generated trend observations (e.g., "3 students have missed DTR deadlines for two consecutive weeks").
- **Recent Notifications Strip:** A short list of the latest system alerts relevant to this adviser.

**Data Displayed:**
- Priority Queue columns: Student Name, Document Type (e.g., "DTR – Week 6"), Submission Date & Time, Urgency Tag (`Urgent` / `Pending` / `In Review`).

**Actions:**
- `Review All` — Navigates to the Document Hub (see 2.3).
- Clicking any row in the Priority Queue — Opens that specific Document Review Session (see 2.4).

---

### 2.2 My Students
**Route:** `/adviser/students`
**Purpose:** Provides the adviser's complete roster of assigned students with at-a-glance compliance indicators for each.

**UI Components:**
- **Student Roster Table:** A paginated list of all students assigned to this adviser.
- **Search Bar:** Search by student name or ID.
- **Filter Controls:** Filter by section, practicum status, or hours range.

**Data Displayed:**
- Table columns: Student Name, Student ID, Section, Deployed Company, Hours Rendered (e.g., 150 / 400), Documents Pending Count, Last Submission Date, Practicum Status (`In Progress` / `Completed` / `Not Yet Deployed`).

**Actions:**
- `View Profile` (per row) — Opens the student's practicum profile with complete personal and deployment details.
- `View Documents` (per row) — Opens a filtered view of the Document Hub showing only that student's submissions.

---

### 2.3 Document Hub
**Route:** `/adviser/review`
**Purpose:** The adviser's primary inbox for managing all incoming student document submissions — organizing them by review status and surfacing AI-flagged items for priority attention.

**UI Components:**
- **Status Tabs:** `Needs Review` (default) and `Approved / History`.
- **Document List Table:** All submissions relevant to this adviser, filtered by the active tab.
- **Bulk Action Toolbar:** Appears when multiple rows are selected.

**Data Displayed:**
- Table columns: Student Name, Section, Document Type (e.g., "Journal #4"), Submission Date, AI Flag Status (`Clean` / `Flagged`), Days Waiting.
- AI Flag Status: `Flagged` indicates the AI pre-validation identified one or more potential issues in the document (e.g., missing fields, date inconsistencies, signature absent). `Clean` means no issues were detected. Flagged documents are sorted to the top of the queue.

**Actions:**
- Clicking any document row — Opens the **Document Review Session** (see 2.4).
- `Batch Approve` (bulk action) — Approves multiple selected documents simultaneously. Only available for documents with a `Clean` AI Flag Status.
- `Reject` / `Return` (bulk action) — Available for selected rows; requires a reason to be entered before confirming.

**Conditions / Dependencies:**
- The `Needs Review` tab only shows documents in `Pending Adviser Review` status.
- Batch Approve is intentionally disabled for flagged documents to prevent bypassing the AI audit step.

---

### 2.4 Document Review Session
**Route:** `/adviser/review/[submissionId]`
**Purpose:** The core evaluation workspace where the adviser reviews a single submission in full, consults the AI pre-validation report, writes and delivers feedback, and issues a final decision.

**Layout:** Two-column split view.

**Left Column — Document Viewer:**
- **PDF / Image Viewer:** Renders the submitted document for reading.
- **Document Switcher Dropdown:** Allows the adviser to navigate between other submissions from the same student (e.g., switch from Journal #4 to Journal #3) without leaving the session.
- **Download Button:** Downloads the original submitted file.

**Header Bar:**
- **Student Name & Info Popover:** Displays student name; hovering/clicking reveals hours rendered, deployed company, and submission ID.
- **Resolution Dropdown:** Final action selector — `Approve` or `Reject / Return for Revision`.

**Right Column — AI Audit & Feedback:**
- **AI Pre-Validation Audit Report (Collapsible):** A structured checklist showing what the AI checked and the outcome per criterion (e.g., "Signature Present — ✅ Pass", "Date Range Consistent with DTR — ❌ Fail", "Company Name Matches MOA — ✅ Pass"). Includes an overall confidence score.
- **Feedback Hub:**
  - `Dictate Feedback` (microphone icon) — Records the adviser's voice and transcribes it into the feedback text area using Speech-to-Text (OpenAI Whisper API).
  - **Tone Selector** — Dropdown to adjust the AI-assisted feedback tone (e.g., `Professional`, `Encouraging`, `Direct`).
  - `Generative Fix` button — Uses AI to automatically draft corrective feedback text based on the AI Audit Report's failed criteria. The adviser reviews and edits before sending.
  - **Feedback Textarea** — Manual editing area. All feedback (dictated, generated, or manually typed) is composed here before submission.

**Actions:**
- `Approve` — Sets the document status to `Approved`, updates the student's progress tracker, and sends the student an approval notification.
- `Reject / Return for Revision` — Sets document status to `Returned`, attaches the Feedback Hub content as adviser remarks, and notifies the student with the feedback message.

**Conditions / Dependencies:**
- The adviser must select a Resolution (Approve or Reject) before the session can be submitted.
- The Generative Fix feature requires at least one failed criterion in the AI Audit Report to generate meaningful output.
- Feedback is required when rejecting. The submit button remains disabled until feedback text is present.

---

## 3. STUDENT PAGES

---

### 3.1 Dashboard
**Route:** `/student`
**Purpose:** Gives students a clear, confusion-free overview of their total progress and a single, prioritized next action to take — eliminating guesswork about what to do next.

**UI Components:**
- **Progress Header:** A large progress bar showing "Hours Rendered vs. Required" (e.g., 120 / 400 Hours — 30% Complete).
- **Next Required Step Panel:** A prominent card identifying the single highest-priority action (e.g., "Priority 1: Upload Endorsement Letter — Download the template, complete it, and submit here."). Includes a `Go to Submission` button.
- **Requirement Status Cards:** A grid displaying the current status of all major submission phases: Before OJT, In OJT, Final Requirements.

**Data Displayed:**
- Status card values per requirement: `Approved` (green), `Pending Review` (yellow), `Action Required` (red), `Locked` (grey).

**Conditions / Dependencies:**
- The Next Required Step panel is automatically calculated based on which requirements are still incomplete, prioritizing blockers first (e.g., a missing MOA blocks deployment and ranks above a missing Journal).

---

### 3.2 Pre-Deployment Requirements

This section covers four separate pages, each following an identical page structure. The four requirements are:

- **3.2a — Resume / CV** (`/student/resume`)
- **3.2b — Parent / Guardian Letter of Consent** (`/student/consent`)
- **3.2c — Memorandum of Agreement (MOA)** (`/student/moa`)
- **3.2d — Endorsement Letter** (`/student/endorsement`)

**Shared Page Structure (all four pages):**

**UI Components:**
- **Status Badge:** Displayed prominently at the top — `Pending Review`, `Approved`, `Returned for Revision`, or `Not Yet Submitted`.
- **Instructions Block:** A step-by-step text explanation of what the requirement is, what is needed, and how to prepare it correctly.
- **Template Download Button:** `Download Official Template` — Downloads the current active template from the Admin-managed library (see 1.5). Visible on all pages where an official template applies.
- **Upload Zone:** A drag-and-drop area accepting PDF uploads (max 20MB). Includes a `Select File` fallback button.
- **Submit Button:** Sends the uploaded file for AI pre-validation, then queues it for adviser review.
- **Adviser Remarks Box:** A read-only panel that appears only when the document status is `Returned for Revision`. Displays the adviser's exact feedback message.
- **Upload Revised File Button:** Appears alongside the Adviser Remarks box when the document is returned. Allows the student to submit a corrected version.

**Conditions / Dependencies:**
- The Upload Zone is disabled if the document status is `Pending Review` (awaiting adviser action). The student cannot resubmit while a version is under review.
- The Endorsement page has an additional two-step flow: Step 1 is requesting the letter (submitting company contact details for the school to prepare the letter); Step 2 is uploading the signed acceptance copy once the company has signed it.
- AI pre-validation runs automatically on upload. If errors are detected, the student is shown an AI Feedback Report before the document is formally submitted to the adviser queue. The student may correct and re-upload, or proceed with submission despite the warnings.

---

### 3.3 Daily Time Record (DTR)
**Route:** `/student/dtr`
**Purpose:** Allows students to submit monthly DTR sheets digitally and view their full attendance history with verification statuses.

**UI Components:**
- **Reporting Period Selector:** A dropdown to select the month/period being submitted (e.g., "November 2024"). Includes a `View Deadlines` link.
- **Upload Zone:** Accepts a scanned or digitized DTR sheet (PDF or high-resolution image, max 10MB).
- **Submit Button:** `Submit Monthly DTR`.
- **Attendance Record Log (sidebar):** A chronological history of all DTR submissions.

**Data Displayed:**
- Attendance Log entries: Reporting Period, Submission Date, Status (`In Review Queue` / `Verification Successful` / `Action Required`), Adviser Remarks (if returned).

**Actions:**
- `Upload Fix` (per returned entry) — Appears on entries with `Action Required` status. Allows uploading a corrected DTR for the flagged period.

**Conditions / Dependencies:**
- A DTR submission cannot be made for a period that already has an `In Review Queue` or `Verification Successful` entry.
- The cumulative verified hours from approved DTR entries feed directly into the progress bar on the Dashboard (3.1) and the lock threshold on the Evaluation page (3.6).

---

### 3.4 Weekly Journal
**Route:** `/student/journal`
**Purpose:** Enables students to write and submit weekly reflection journals about their practicum experience, with AI-assisted dictation to ease the writing process.

**UI Components:**
- **Journal Entry Composer:** A multi-entry interface showing one journal slot at a time (e.g., Entry 1 of 3), navigable via numbered tabs.
- **AI Dictation Toolbar:** Contains `Start Dictation` (Speech-to-Text via Whisper API) and `Refinement` (AI rephrasing of the transcribed text for clarity). Includes a mode label: "Speaking to Summary."
- **Journal Narrative Textarea:** The editable text area where the final journal content is composed and reviewed before submission.
- **Word Count Display:** Live word count shown below the textarea.
- **Submit Button:** `Submit Entry [N]`.
- **Reflection History Sidebar:** A list of all submitted journal entries and their statuses.

**Data Displayed:**
- History sidebar entries: Entry title (e.g., "Entry 1 — First Impressions"), Submission Date, Status (`Verified` / `In Review Queue` / `Awaiting Submission`).
- Adviser Comments section (below history): Displays the adviser's comments if feedback was provided.

**Conditions / Dependencies:**
- Journal entries must be submitted in order (Entry 2 is not available until Entry 1 is submitted and approved).
- The Refinement tool is only available after a successful dictation session — it cannot be used on manually typed text.
- Adviser Comments apply globally to the journal section, not per-entry.

---

### 3.5 Training Plan
**Route:** `/student/training-plan`
**Purpose:** Allows students to submit and track their agreed-upon task plan for the practicum period, as signed off by their industry supervisor.

**UI Components:**
- **Status Badge:** `Not Yet Submitted`, `Pending Review`, `Approved`, or `Returned for Revision`.
- **Instructions Block:** Explains what the training plan is and how to obtain supervisor sign-off.
- **Upload Zone:** Accepts a PDF of the signed training plan (max 10MB).
- **Submit Button:** `Submit Training Plan`.
- **Task Checklist (view-only):** Once approved, displays a visual checklist of the tasks listed in the submitted plan for reference throughout the practicum.
- **Adviser Remarks Box:** Read-only; visible only if the document is returned for revision.
- **Upload Revised File Button:** Available when document status is `Returned for Revision`.

**Conditions / Dependencies:**
- The Task Checklist only renders after the training plan has been approved.
- This requirement does not block other submissions but is tracked as part of overall compliance.

---

### 3.6 Evaluation & Completion (Final Requirements)
**Route:** `/student/evaluation`
**Purpose:** Manages the student's end-of-practicum deliverables — the final supervisor evaluation and the institutional Certificate of Completion — with strict access controls tied to verified hour completion.

**UI Components:**
- **Lock Status Banner:** A prominent banner shown when the upload zone is locked (e.g., "Locked: 400 Verified Hours Required. You have completed 350 hours. 50 hours remaining.").
- **Final Requirement Label:** "Requirement 06: Final Performance Evaluation — This document is issued by your industry supervisor at the very end of your practicum. It contains your final numerical and descriptive ratings."
- **Upload Zone:** Disabled and greyed out when locked; enabled once the hour threshold is verified.
- **Submit Button:** `Submit Final Evaluation`.
- **Grading Status Panel:** Displays the evaluation score and descriptive rating once the adviser has reviewed the submitted evaluation.
- **Certificate of Completion Button:** `Generate Certificate` — appears only after the Final Evaluation is approved.

**Data Displayed:**
- Lock banner: Required hours threshold, current verified hours, remaining hours.
- Grading Status: Numerical grade, descriptive rating (e.g., Satisfactory / Outstanding), date reviewed.

**Actions:**
- `Submit Final Evaluation` — Uploads the supervisor-signed evaluation for adviser review.
- `Generate Certificate` — Produces the institutional Certificate of Completion as a downloadable PDF.

**Conditions / Dependencies:**
- The upload zone is locked until the required OJT hours (configured in Admin Settings, see 1.8) are verified through approved DTR submissions.
- The Grading Status panel is hidden until the adviser has reviewed and scored the submission.
- The `Generate Certificate` button is hidden until both the Final Evaluation is approved and the Grading Status has been recorded by the adviser.
- The required hours threshold displayed in the lock banner is pulled dynamically from Admin Settings — a change by the admin is reflected immediately.