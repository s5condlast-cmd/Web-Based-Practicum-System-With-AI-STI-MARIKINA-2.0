# Web-Based Practicum System with AI
## System Documentation — STI College Marikina
*Reconciled against actual system build | All values verified | Version 3.0*

---

## System-Wide Constraints

| Constraint | Value |
|---|---|
| Total Required OJT Hours | **460 Hours** |
| Maximum File Upload Size | **50 MB** (all document types) |
| Color Palette | Monochromatic — black, white, and zinc only. UI state is communicated through iconography, contrast, and typography — not color semantics. |
| Section Nomenclature | Standardized format: `BSIT401`, `BSIT402`, etc. No free-text section names permitted. |
| Student Progress Tags | Three distinct states: `On Track`, `Behind`, `At Risk` |
| AI Validation Scope | Content-level only — spelling, grammar, missing fields, information inconsistencies. Does **not** check font, size, spacing, or visual alignment. |

---

## Table of Contents

**Part 1 — Requirements**
1. [Requirements Analysis](#part-1--requirements-analysis)
2. [Basis from Interview Findings](#2-basis-from-interview-findings)
3. [Requirements Documentation](#3-requirements-documentation)

**Part 2 — Page Specifications**
4. [Public & Authentication Pages](#part-2--page-specifications)
5. [Admin Pages](#2-admin-pages)
6. [Adviser Pages](#3-adviser-pages)
7. [Student Pages](#4-student-pages)

---

---

# PART 1 — REQUIREMENTS ANALYSIS

---

## 1. Requirements Analysis

### Who
- **Students** — submit, track, and revise practicum requirements throughout the practicum lifecycle.
- **Practicum Advisers** — oversee assigned student batches, review submitted documents, and monitor compliance status.
- **System Administrators** — manage user accounts, upload official document templates, and configure system-wide settings.

### What
- Submission of practicum documents (Resume, MOA, Endorsement Letter, DTR entries, and Journals).
- Automatic AI pre-validation of submitted documents — checks for missing fields, spelling, grammar, and content inconsistencies — before the document reaches the adviser.
- Review, approval, and structured feedback on submitted documents by the assigned adviser, who also manually verifies formatting against official templates.
- Monitoring of student compliance and practicum progress in real time.
- Secure storage and retrieval of practicum records.
- Generation of practicum-related compliance reports.

### Where
- Web-based platform accessible via computers and mobile devices.
- Used on-campus, off-campus, and at partner company sites.
- Requires a stable internet connection for system access.

### When
- **Pre-deployment:** Document submission and approval before the student begins rendering hours.
- **During deployment:** Ongoing DTR logging, journal submission, and adviser monitoring.
- **Deadline-driven:** Automated alerts and review cycles tied to MOA deadlines and submission schedules.
- **Post-deployment:** Final evaluation submission, clearance, and certificate generation.

### How

| Area | Current State | Proposed System |
|---|---|---|
| Document Submission | Physical printing and manual hand-delivery to adviser | Online upload via centralized web platform |
| Document Checking | Manual inspection by adviser — checks content, formatting, font, size, and spacing | AI pre-validates content-level issues (spelling, grammar, missing fields, inconsistencies); adviser manually verifies font, size, spacing, and layout against official templates |
| Tracking | Handwritten checklists, fragmented across 5+ apps (MS Word, Messenger, Outlook, OneDrive, ELMS) | Centralized digital dashboard with real-time status tracking per requirement |
| Communication | In-person consultations and informal messaging apps | Automated in-system notifications and structured adviser feedback with speech-to-text and generative text support |
| Reporting | Manual encoding from scattered paper and digital files | Automated report generation with CSV/PDF export |

---

## 2. Basis from Interview Findings

The following data points were gathered from an interview with the practicum adviser and directly informed the system requirements documented below.

**Volume & Workload**
- A single adviser processes an estimated **1,000 to 1,500 documents** per semester for a class of 30–33 students, including resumes, weekly journals, DTRs, MOAs, and integration papers.
- The adviser dedicates approximately **1 hour daily** to inspecting documents and identifying basic errors prior to student deployment.
- An average document undergoes **1 to 2 revision cycles**, most commonly due to students submitting documents with incorrect font sizes, wrong spacing, or missing fields.

**Workflow Bottlenecks**
- **60–70% of the current workflow relies on hardcopy submissions**, exposing documents to physical damage, misplacement, and packaging overhead (e.g., plastic envelope requirements).
- MOA processing takes **several weeks** due to physical routing and manual signature collection from academic heads and company representatives.
- Students without personal laptops introduce a **24-hour delay** in revision cycles, as they cannot reprint corrected documents on the same day.

**Technology Fragmentation**
- The adviser currently manages the entire workflow across **at least 5 platforms**: MS Word, Facebook Messenger, Outlook, OneDrive, and ELMS.
- OneDrive adoption is largely deferred until post-OJT, leaving the critical pre-deployment and weekly tracking phases entirely manual.

**AI Value & Adoption**
- The adviser estimates AI-assisted validation could **eliminate up to 70% of document errors** by automatically catching spelling, grammar, and content-level issues before files reach the review queue.
- The adviser rated the necessity of the proposed system at **9 out of 10**, contingent on the system providing clear templates and streamlining the inspection process.
- The highest-priority automation needs identified were: **(1) automated document inspection for resumes and journals**, and **(2) centralized logging and tracking of DTR and journal submissions**.

---

## 3. Requirements Documentation

### 3.1 Functional Requirements

#### Student Functional Requirements
1. The system shall allow students to create and manage a practicum profile.
2. The system shall allow students to upload practicum documents in digital format.
3. The system shall display the real-time submission status of each practicum requirement.
4. The system shall notify students of missing, returned, or approved documents.
5. The system shall allow students to submit revisions of returned requirements.
6. The system shall allow students to log daily time records (DTR) and submit semester journals during the active practicum period.
7. The system shall provide students access to official document templates uploaded by the administrator.
8. The system shall display AI-generated feedback on content-level issues detected in uploaded documents prior to adviser review.

#### Practicum Adviser Functional Requirements
1. The system shall allow advisers to view assigned students and their individual compliance status.
2. The system shall allow advisers to review submitted documents within a centralized document hub.
3. The system shall allow advisers to approve, reject, or return documents with structured written remarks.
4. The system shall allow advisers to generate endorsement letters using administrator-provided templates.
5. The system shall allow advisers to monitor student progress, hours rendered, and overall practicum compliance throughout the semester.
6. The system shall display AI-generated alerts highlighting documents that contain detected content-level issues, reducing the adviser's initial screening workload.
7. The system shall provide advisers with speech-to-text dictation and generative text tools to assist in drafting document feedback efficiently.

#### Administrator Functional Requirements
1. The system shall allow administrators to manage user accounts and role assignments.
2. The system shall allow administrators to upload, update, and manage official document templates.
3. The system shall allow administrators to create practicum terms, batches, and assign advisers to student sections.
4. The system shall allow administrators to configure MOA processing deadlines and automated reminder schedules.
5. The system shall generate automated notifications for approaching MOA deadlines.
6. The system shall generate consolidated compliance reports exportable in PDF and CSV formats.
7. The system shall maintain a full audit trail of user actions for accountability and institutional review.
8. The system shall allow administrators to perform final document verification and grant graduation clearance.

#### AI-Assisted Functional Requirements
1. The system shall automatically check uploaded documents for required fields and detect blank or incomplete sections.
2. The system shall flag content-level inconsistencies in submitted documents, including spelling errors, grammatical issues, mismatched information across documents (e.g., company name inconsistent with the MOA), and missing mandatory entries.
3. The system shall classify submitted documents based on document type to route them correctly within the system.
4. The system shall assist advisers by surfacing and prioritizing documents that contain detected content issues, allowing advisers to focus their review effort accordingly.
5. The system shall provide speech-to-text transcription to assist students in composing journal entries and advisers in dictating document feedback.
6. The system shall provide generative text assistance to help students refine journal drafts and to help advisers produce structured, professional feedback remarks.

> **Scope Boundary — AI vs. Adviser Responsibility**
> The AI validation feature covers **content-level checking only**. It does not inspect or enforce visual formatting elements such as font type, font size, line spacing, or document layout alignment against the official administrator-provided templates. Verification that a submitted document conforms to the official template's visual formatting standards remains the **manual responsibility of the assigned practicum adviser** during the document review process.

---

### 3.2 Non-Functional Requirements

#### Usability Requirements
1. The system shall have an intuitive and user-friendly interface requiring minimal training for all user roles.
2. The system shall clearly display submission instructions, requirement checklists, and template download options for students.
3. The system shall provide clear, human-readable feedback messages for all AI-detected issues and system notifications.

#### Performance Requirements
1. The system shall process document uploads and AI pre-validation within an acceptable response time under normal load conditions.
2. The system shall support concurrent access by multiple users without degradation of performance.
3. The system shall display real-time submission status updates across all dashboards.

#### Security Requirements
1. The system shall require authenticated login for all user roles.
2. The system shall enforce role-based access control, ensuring users can only access data and functions appropriate to their role.
3. The system shall protect all stored documents from unauthorized access.
4. The system shall retain complete submission and action history for institutional accountability.

#### Reliability Requirements
1. The system shall ensure data integrity during all document uploads and database updates.
2. The system shall store all practicum records securely for future retrieval and accreditation purposes.
3. The system shall minimize unplanned downtime during active academic periods.

#### Scalability Requirements
1. The system shall support an increasing number of student users across multiple semesters without requiring significant rework.
2. The system architecture shall allow for the addition of new features and modules without disrupting existing functionality.

---

### 3.3 Constraints and Limitations
1. The system shall not capture real-time biometric or GPS-based attendance data. DTR entries are student-submitted and subject to adviser verification — not automated clock-in/clock-out.
2. The system shall not integrate with external company or government systems. All practicum data is managed solely within the institutional platform.
3. The system shall operate strictly within the academic policies and data privacy standards of STI College Marikina.
4. The AI validation feature is limited to content-level document analysis. Font type, font size, line spacing, and visual alignment against official templates are outside the AI's validation scope and must be verified manually by the assigned adviser.

---

---

# PART 2 — PAGE SPECIFICATIONS

## Formatting Conventions

| Field | Description |
|---|---|
| **Route** | The URL path for the page |
| **Purpose** | One-sentence summary of what the page does and why |
| **UI Components** | Visible elements rendered on the page |
| **Data Displayed** | Specific fields or values shown to the user |
| **Actions** | Interactive controls the user can trigger |
| **Conditions / Dependencies** | Rules that affect visibility, access, or behavior |

---

## 1. PUBLIC & AUTHENTICATION PAGES

---

### 1.1 Landing Page
**Route:** `/`
**Purpose:** Public-facing promotional interface for unauthenticated visitors. Presents the system's features and directs users to log in.

**UI Components:**
- Hero section with system name and description.
- Feature highlights panel.
- `Go to Login` CTA button.

**Conditions / Dependencies:**
- Authenticated users who visit `/` are automatically redirected to their role-specific dashboard.

---

### 1.2 Login
**Route:** `/login`
**Purpose:** Unified authentication portal for all roles. Captures credentials, verifies role, and routes the user to the correct dashboard.

**UI Components:**
- Email input field.
- Password input field.
- `Login` button.
- `Forgot Password?` link.

**Actions:**
- `Login` — Verifies credentials against the database. On success, redirects to `/admin`, `/adviser`, or `/student` based on role. On failure, displays an inline error message.
- `Forgot Password?` — Navigates to the Forgot Password page (see 1.3).

---

### 1.3 Forgot Password
**Route:** `/forgot-password`
**Purpose:** Secure, manual password recovery flow. Submits a reset request directly to the Admin's queue for human verification — no automated email is sent.

**UI Components:**
- Student / Staff ID input field.
- Registered email input field.
- `Submit Reset Request` button.
- Confirmation message panel (shown after submission).

**Data Displayed:**
- Post-submission: "Your request has been submitted. An administrator will review and process your reset within [X] business days."

**Actions:**
- `Submit Reset Request` — Logs the request in the Admin's User Management queue (see 2.3). The admin manually verifies identity and issues the reset.

**Conditions / Dependencies:**
- No automated password reset email is generated. All resets are human-approved by the Admin.
- The user receives an in-system notification once the Admin approves the reset.

---

## 2. ADMIN PAGES

---

### 2.1 Dashboard
**Route:** `/admin`
**Purpose:** Gives the administrator a real-time overview of system health, student compliance, and recent activity — the command center for system-wide monitoring.

**UI Components:**
- **Top KPI Cards (4):** Total Students, Active Advisers, Documents Pending Review, Overall Completion Rate (%).
- **System Pulse Chart:** A line/bar graph visualizing document submission volume over the last 30 days.
- **Quick Actions Panel:** Shortcut buttons for the most common admin tasks.
- **Recent Activity Feed:** A scrolling, chronological log of system-wide events.

**Data Displayed:**
- KPI card values pulled from the live database.
- Activity feed entries (e.g., "Alice submitted Journal #2 — 2 hours ago", "Mr. Smith approved MOA for Bob — Yesterday").

**Actions:**
- `Add New User` — Opens the Add User modal (see 2.3).
- `Upload Template` — Navigates to the Templates page (see 2.5).
- `Generate Report` — Navigates to the Reports page (see 2.7).

---

### 2.2 System Monitoring
**Route:** `/admin/monitoring`
**Purpose:** Provides a diagnostic view of institutional compliance health, flags at-risk students, surfaces adviser workload imbalances, and displays real-time security or policy breach alerts.

**UI Components:**
- **Compliance Health Bars:** Visual progress bars for each major requirement type (MOA, DTR, Journal, Evaluation).
- **At-Risk Students Table:** Students who are significantly behind on required hours.
- **Active Faculty Load Table:** All advisers and their current student counts, tagged by workload status.
- **Real-Time Alerts Panel:** System-generated critical flags.

**Data Displayed:**
- Compliance bars: requirement name and percentage complete.
- At-Risk table columns: Student Name, Section, Hours Rendered, Hours Deficit, Assigned Adviser, Progress Tag (`On Track` / `Behind` / `At Risk`).
- Faculty Load table columns: Adviser Name, Department, Student Count, Load Tag (`Optimal` / `Overloaded`).
- Alert examples: "MOA Breach Detected — 5 students exceeded the mandatory insurance filing deadline for Cycle B."

**Actions:**
- `Send Alert` (per at-risk student row) — Triggers an automated notification to the student and their adviser.
- `View System Log` — Opens the full audit trail.

**Conditions / Dependencies:**
- "Overloaded" tag is applied when an adviser exceeds the system-configured maximum student load (set in Settings, see 2.8).
- Real-time alerts are only generated if the Automated Alerts toggle is enabled in Settings (see 2.8).

---

### 2.3 User Management
**Route:** `/admin/users`
**Purpose:** Central directory for creating, editing, and controlling access for all system accounts — students, advisers, and administrators.

**UI Components:**
- **Role Filter Tabs:** Switch the table view between `All`, `Students`, `Advisers`, and `Admins`.
- **Search & Filter Bar:** Search by name or ID; filter by Department or Account Status.
- **User Data Table:** The primary list of all accounts.
- **Add User Modal:** A form overlay for creating a new account.

**Data Displayed:**
- Table columns: Full Name, ID Number, Email Address, Assigned Section / Adviser, Account Status (`Active` / `Inactive` / `Suspended`), Last Login Date.
- Password Reset Requests queue: pending manual reset requests submitted via the Forgot Password page.

**Actions:**
- `Add User` — Opens a modal with input fields: ID Number, Full Name, Role, Department. Submitting creates the account.
- Row actions (per user):
  - `Edit` — Opens an inline edit form for the user's details.
  - `Reset Password` — Admin manually verifies identity and issues the new credentials. The user is notified via in-system notification once approved.
  - `Disable Account` — Deactivates the account. Reversible.

---

### 2.4 Documents
**Route:** `/admin/documents`
**Purpose:** Provides the administrator with a global, institution-wide audit view of all submitted documents and the decisions made on them — for oversight and compliance auditing only, not primary document review.

**UI Components:**
- **Global Document Table:** A master, paginated list of every document submission in the system.
- **Filter Bar:** Filter by Document Type, Status, Date Range, Department, or Adviser.

**Data Displayed:**
- Table columns: Document ID, Student Name, Student ID, Document Type, Submission Date, Assigned Adviser, Status (`Pending` / `Approved` / `Rejected`), AI Flag (`Clean` / `Flagged`).

**Actions:**
- `View` (per row) — Opens a read-only version of the Document Review Session. Admins can audit the AI analysis and the adviser's decision but cannot alter them.

**Conditions / Dependencies:**
- Admins cannot approve or reject documents from this page. Final document decisions belong exclusively to the assigned Adviser.

---

### 2.5 Templates
**Route:** `/admin/templates`
**Purpose:** Manages the official, standardized document templates that students download when preparing their requirements, ensuring everyone uses the correct and current versions.

**UI Components:**
- **Template Library Table:** A list of all managed official forms.

**Data Displayed:**
- Table columns: Template Name, File Format, Last Updated Date, Uploaded By, Active Status (`Active` / `Inactive`).

**Actions:**
- `Upload New Version` — Replaces the current template file. The old version is archived, not deleted.
- `Download` — Downloads the current active version of a template.
- `Deactivate` — Hides the template from the student portal download library. Does not delete it.

---

### 2.6 Announcements
**Route:** `/admin/announcements`
**Purpose:** Allows administrators to broadcast official notices, deadlines, and system updates to targeted groups within the system.

**UI Components:**
- **Announcement Composer:** A rich text editor for drafting the announcement body.
- **Target Audience Dropdown:** Options — `All Users`, `Advisers Only`, `Students Only`, `Specific Section`.
- **Announcement History Table:** A log of all past announcements sent.

**Data Displayed:**
- History table columns: Announcement Title, Date & Time Sent, Target Audience, Sender.

**Actions:**
- `Send Announcement` — Publishes the notice and triggers in-system notifications for the target group.
- `Delete` (per history row) — Removes from the history log. Does not unsend.

---

### 2.7 Reports
**Route:** `/admin/reports`
**Purpose:** Aggregates system-wide data into exportable reports for institutional review, accreditation preparation, and process improvement.

**UI Components:**
- **Summary Metrics Header:** High-level KPIs for the filtered period.
- **Department Performance Chart:** A comparative bar chart across departments or programs.
- **Critical Bottlenecks Panel:** A ranked list of which requirement types have the longest average approval time.
- **Date Range Filter:** Scopes all data to a specific academic period.

**Data Displayed:**
- Summary metrics: Total Active Students, Total Documents Processed, Average Review Time (days), Overall Completion Rate (%).
- Department chart: Completion rate per department (e.g., Computer Science 94%, Information Technology 88%).
- Bottlenecks: Requirement name and average days to approval.

**Actions:**
- `Export PDF` — Generates a formatted PDF report for the selected date range.
- `Export CSV` — Exports raw table data for further analysis.

---

### 2.8 Settings
**Route:** `/admin/settings`
**Purpose:** Configures system-wide policies, academic parameters, and automated behavior rules that affect how all modules operate.

**Data Displayed / Input Fields:**
- Academic Configuration: Current Academic Year, Current Semester (1st / 2nd / Summer), Total Required OJT Hours (default: 460), Maximum Adviser Student Load.
- System Branding: Institution Name.
- Automated Alerts Toggles: Enable/disable notifications for new submissions, weekly progress summaries, AI validation flags, and approaching MOA deadlines.
- Security: Toggle to enforce Two-Factor Authentication (2FA) for all accounts.

**Conditions / Dependencies:**
- Changes to Required OJT Hours affect the lock threshold on the Student Evaluation page (see 4.6).
- Changes to Maximum Adviser Load affect "Overloaded" tagging on the Monitoring page (see 2.2).
- Disabling Automated Alerts suppresses all system-generated notifications system-wide.

---

### 2.9 Document Verification
**Route:** `/admin/verification`
**Purpose:** The final institutional checkpoint. Allows the admin to review a student's complete submission portfolio before officially granting graduation clearance.

**UI Components:**
- **Student Search:** Search by name or ID to locate the student's portfolio.
- **Completion Checklist:** A read-only summary of all required documents and their approval statuses.
- **Hours Verification Panel:** Confirms total verified DTR hours meet the 460-hour requirement.
- **Grant Clearance Button:** `Grant Graduation Clearance`.

**Data Displayed:**
- Per requirement: Document name, submission date, adviser who approved, approval date.
- Hours summary: Total verified hours, required threshold (460), clearance eligibility.

**Actions:**
- `Grant Graduation Clearance` — Officially marks the student as cleared. Triggers the student's Completion page to unlock (see 4.7).

**Conditions / Dependencies:**
- `Grant Graduation Clearance` is only enabled when: (1) all required documents are `Approved`, and (2) verified DTR hours total 460 or more.
- The admin cannot modify or reject individual documents from this page.

---

## 3. ADVISER PAGES

---

### 3.1 Dashboard
**Route:** `/adviser`
**Purpose:** Gives the adviser a focused, prioritized view of their own cohort's status — highlighting what needs immediate attention so they can manage their review queue efficiently.

**UI Components:**
- **KPI Cards (4):** My Total Students, Documents Pending Review, Documents Approved (this semester), Average Hours Rendered (across my students).
- **Priority Queue Table:** A sorted list of documents waiting for review, ordered by longest waiting time first.
- **Class Performance Summary:** A visual split showing how many of the adviser's students are On Track, Behind, or At Risk.
- **Adviser Insights Panel:** AI-generated trend observations (e.g., "3 students have missed DTR deadlines for two consecutive weeks").
- **Recent Notifications Strip:** A short list of the latest system alerts relevant to this adviser.

**Data Displayed:**
- Priority Queue columns: Student Name, Document Type (e.g., "Journal Entry 2"), Submission Date & Time, Urgency Tag (`Urgent` / `Pending` / `In Review`).

**Actions:**
- `Review All` — Navigates to the Document Hub (see 3.3).
- Clicking any row in the Priority Queue — Opens that specific Document Review Session (see 3.4).

---

### 3.2 My Students
**Route:** `/adviser/students`
**Purpose:** Provides the adviser's complete roster of assigned students with at-a-glance compliance indicators for each.

**UI Components:**
- **Student Roster Table:** A paginated list of all students assigned to this adviser.
- **Search Bar:** Search by student name or ID.
- **Filter Controls:** Filter by section (e.g., `BSIT401`), progress tag, or hours range.

**Data Displayed:**
- Table columns: Student Name, Student ID, Section, Deployed Company, Hours Rendered (e.g., 150 / 460), Documents Pending Count, Last Submission Date, Progress Tag (`On Track` / `Behind` / `At Risk`), Practicum Status (`In Progress` / `Completed` / `Not Yet Deployed`).

**Actions:**
- `View Profile` (per row) — Opens the student's practicum profile.
- `View Documents` (per row) — Opens a filtered Document Hub view showing only that student's submissions.

---

### 3.3 Document Hub
**Route:** `/adviser/review`
**Purpose:** The adviser's primary inbox for managing all incoming student document submissions — organizing them by review status and surfacing AI-flagged items for priority attention.

**UI Components:**
- **Status Tabs:** `Needs Review` (default) and `Approved / History`.
- **Document List Table:** All submissions relevant to this adviser, filtered by the active tab.
- **Bulk Action Toolbar:** Appears when multiple rows are selected.

**Data Displayed:**
- Table columns: Student Name, Section, Document Type, Submission Date, AI Flag Status (`Clean` / `Flagged`), Days Waiting.

> **AI Flag Status:** `Flagged` means the AI pre-validation detected one or more content-level issues (e.g., missing fields, date inconsistencies, mismatched information). `Clean` means no content issues were detected. Note: a `Clean` flag does not guarantee the document's formatting (font, size, spacing) conforms to the official template — the adviser must verify that manually during review.

**Actions:**
- Clicking any document row — Opens the Document Review Session (see 3.4).
- `Batch Approve` (bulk) — Only available for `Clean` flagged documents.
- `Reject / Return` (bulk) — Requires a reason before confirming.

**Conditions / Dependencies:**
- Batch Approve is intentionally disabled for `Flagged` documents to prevent bypassing the AI audit step.

---

### 3.4 Document Review Session
**Route:** `/adviser/review/[submissionId]`
**Purpose:** The core evaluation workspace where the adviser reviews a single submission in full, consults the AI pre-validation report, writes and delivers feedback, and issues a final decision.

**Layout:** Two-column split view.

**Left Column — Document Viewer:**
- PDF / Image Viewer rendering the submitted document.
- Document Switcher Dropdown — navigate between the same student's other submissions without leaving the session.
- Download Button — downloads the original submitted file.

**Header Bar:**
- Student Name & Info Popover — hours rendered, deployed company, submission ID.
- Resolution Dropdown — `Approve` or `Reject / Return for Revision`.

**Right Column — AI Audit & Feedback:**
- **AI Pre-Validation Audit Report (Collapsible):** A structured checklist of what the AI checked with pass/fail results per criterion (e.g., "Signature Field Present — ✅ Pass", "Company Name Consistent with MOA — ❌ Fail"). Includes an overall confidence score. Covers **content-level issues only**.
- **⚠️ Manual Formatting Check (Adviser Responsibility):** A clearly labeled reminder that the adviser must manually verify the document's font, size, spacing, and layout against the official admin template — these are outside the AI's scope.
- **Feedback Hub:**
  - `Dictate Feedback` — Records adviser's voice and transcribes it via Speech-to-Text (OpenAI Whisper API).
  - **Generative Text Assist** — AI drafts or improves the adviser's feedback text for clarity and tone. Works on both dictated and manually typed feedback. Tone Selector sets the style before it runs (`Professional` / `Encouraging` / `Direct`).
  - `Generative Fix` — Drafts corrective feedback based specifically on the AI Audit Report's failed criteria. Only available when at least one criterion has failed.
  - **Feedback Textarea** — Final editable area where all feedback is reviewed and confirmed before submission.

**Actions:**
- `Approve` — Sets document status to `Approved`, updates the student's progress tracker, and notifies the student.
- `Reject / Return for Revision` — Sets status to `Returned`, attaches the feedback as adviser remarks, and notifies the student.

**Conditions / Dependencies:**
- A Resolution must be selected before the session can be submitted.
- Feedback is required when rejecting — the submit button remains disabled until feedback text is present.
- The adviser is solely responsible for manually checking that the document's formatting (font, size, spacing, margins) matches the official admin-provided template.

---

## 4. STUDENT PAGES

---

### 4.1 Dashboard
**Route:** `/student`
**Purpose:** Gives students a clear, confusion-free overview of their total progress and a single, prioritized next action — eliminating guesswork about what to do next.

**UI Components:**
- **Progress Ring / Header:** A dynamic progress ring showing "Hours Rendered vs. Required" (e.g., 120 / 460 Hours — 26% Complete).
- **Next Required Step Panel:** A prominent card identifying the single highest-priority action (e.g., "Priority 1: Upload Endorsement Letter"). Includes a `Go to Submission` button.
- **Requirement Status Cards:** A grid displaying the current status of all major submission phases: Before OJT, In OJT, Final Requirements.
- **Quick Action Buttons:** Direct shortcuts to `Log DTR` and `Submit Document`.

**Data Displayed:**
- Progress ring: current rendered hours, required hours (460), percentage complete.
- Status card values: `Approved`, `Pending Review`, `Action Required`, `Locked`.

**Conditions / Dependencies:**
- The Next Required Step panel is automatically calculated based on which requirements are still incomplete, prioritizing blockers first (e.g., a missing MOA blocks deployment and ranks above a missing Journal entry).

---

### 4.2 Progress Tracker
**Route:** `/student/progress`
**Purpose:** Provides a detailed, step-by-step visual timeline of the student's exact phase in the practicum lifecycle.

**UI Components:**
- **Lifecycle Stepper:** Shows all phases in order: `Pre-Practicum → Rendering Hours → Post-Practicum → Clearance`.
- **Phase Status Indicators:** Each phase is marked `Completed`, `In Progress`, or `Locked`.
- **Step Detail Panels:** Expanding each phase reveals the specific requirements and their statuses.

**Conditions / Dependencies:**
- Subsequent phases are locked until all prerequisites in the current phase are met.
- The stepper updates in real time as documents are approved and DTR hours are verified.

---

### 4.3 Pre-Deployment Requirements
**Routes:** `/student/resume` · `/student/consent` · `/student/moa` · `/student/endorsement`

This section covers four separate pages sharing an identical structure:
- **4.3a — Resume / CV**
- **4.3b — Parent / Guardian Letter of Consent**
- **4.3c — Memorandum of Agreement (MOA)**
- **4.3d — Endorsement Letter**

**Shared Page Structure:**

**UI Components:**
- **Status Badge:** `Not Yet Submitted`, `Pending Review`, `Approved`, or `Returned for Revision`.
- **Instructions Block:** Step-by-step explanation of what the requirement is, what is needed, and how to prepare it correctly.
- **Template Download Button:** `Download Official Template` — downloads the current active template from the Admin-managed library (see 2.5).
- **Upload Zone:** Drag-and-drop area accepting PDF uploads (max 50MB). Includes a `Select File` fallback button.
- **Submit Button:** Sends the uploaded file for AI pre-validation, then queues it for adviser review.
- **Adviser Remarks Box:** Read-only panel visible only when status is `Returned for Revision`. Displays the adviser's exact feedback.
- **Upload Revised File Button:** Appears alongside the Adviser Remarks box when the document is returned.

**Conditions / Dependencies:**
- The Upload Zone is disabled while a document is in `Pending Review` status.
- The Endorsement page has a two-step flow: Step 1 — submit company contact details for the school to prepare the letter; Step 2 — upload the signed acceptance copy once the company has signed it.
- AI pre-validation runs automatically on upload and checks for **content-level issues only** (missing fields, blank sections, information inconsistencies, date errors). It does **not** validate font, font size, line spacing, or layout against the admin template — the adviser verifies those manually. If content issues are detected, the student sees an AI Feedback Report before the document is queued for the adviser. The student may correct and re-upload, or proceed with the warnings.

---

### 4.4 Daily Time Record (DTR)
**Route:** `/student/dtr`
**Purpose:** Allows students to log their daily IN/OUT times directly into the system. Hours are automatically calculated per entry and aggregated toward the 460-hour requirement.

**UI Components:**
- **Date Selector:** Picks the specific day being logged.
- **Time-In / Time-Out Fields:** Input fields for the student's daily start and end times.
- **Calculated Hours Display:** Auto-computes rendered hours for the selected day.
- **Log Entry Button:** `Log Today's Hours` — saves the entry to the attendance record.
- **Attendance Record Log:** A chronological history of all logged DTR entries.
- **Running Total Banner:** Displays cumulative verified hours vs. the 460-hour target (e.g., "210 / 460 Hours Logged").

**Data Displayed:**
- Attendance Log columns: Date, Time-In, Time-Out, Hours Rendered (calculated), Status (`Pending Adviser Verification` / `Verified` / `Flagged`), Remarks.

**Actions:**
- `Log Today's Hours` — Submits the day's time entry for adviser verification.
- `Edit` (per unverified entry) — Allows correcting a submitted but not yet verified entry.

**Conditions / Dependencies:**
- Only one entry per calendar day is permitted.
- A day's entry cannot be edited once marked `Verified` by the adviser.
- Cumulative hours from `Verified` entries feed the progress ring on the Dashboard (4.1) and the lock threshold on the Evaluation page (4.6).

---

### 4.5 Journal
**Route:** `/student/journal`
**Purpose:** Enables students to write and submit three reflection journals across the semester, with AI-assisted tools to ease the writing process. One entry is required per 123-hour milestone.

**UI Components:**
- **Journal Entry Composer:** A 3-entry interface (Entry 1, 2, 3) navigable via numbered tabs.
- **AI Dictation Toolbar:** `Start Dictation` — records the student's voice and transcribes it into the narrative textarea via Speech-to-Text (OpenAI Whisper API).
- **Generative Text Assist Button:** `Refine / Improve` — uses AI to improve the clarity, structure, and grammar of whatever is currently in the textarea (works on both dictated and manually typed text). The student reviews and edits before submitting.
- **Journal Narrative Textarea:** Editable area where the final journal content is composed.
- **Word Count Display:** Live word count shown below the textarea.
- **Submit Button:** `Submit Entry [N]`.
- **Reflection History Sidebar:** All three journal entries and their statuses.

**Data Displayed:**
- History entries: Entry title (e.g., "Entry 1"), Submission Date, Status (`Verified` / `In Review Queue` / `Awaiting Submission`).
- Adviser Comments: Displayed below the history sidebar if the adviser has provided feedback.

**Conditions / Dependencies:**
- Exactly **3 journal entries** are required per semester, unlocking at each 123-hour milestone: 123 hrs → Entry 1, 246 hrs → Entry 2, 369 hrs → Entry 3.
- An entry's composer is locked until the corresponding verified DTR hour milestone is reached.
- Journal entries must be submitted in order — Entry 2 is not available until Entry 1 is submitted and approved.
- No image attachments are supported on journal entries.
- Adviser Comments apply globally to the journal section, not per entry.

---

### 4.6 Evaluation
**Route:** `/student/evaluation`
**Purpose:** Manages the student's final supervisor evaluation submission, with access locked until the 460-hour requirement is verified.

**UI Components:**
- **Lock Status Banner:** "Locked: 460 Verified Hours Required. You have completed [X] hours. [Y] hours remaining."
- **Final Requirement Label:** Explains the Final Performance Evaluation and what it contains.
- **Upload Zone:** Disabled and greyed out when locked; enabled once 460 hours are verified.
- **Submit Button:** `Submit Final Evaluation`.
- **Grading Status Panel:** Displays the evaluation score and descriptive rating once the adviser has reviewed the submission.

**Data Displayed:**
- Lock banner: Required hours threshold (460), current verified hours, remaining hours.
- Grading Status: Numerical grade, descriptive rating (e.g., Satisfactory / Outstanding), date reviewed.

**Actions:**
- `Submit Final Evaluation` — Uploads the supervisor-signed evaluation for adviser review.

**Conditions / Dependencies:**
- Upload zone is locked until verified DTR hours reach 460.
- The Grading Status panel is hidden until the adviser has reviewed and scored the submission.
- The 460-hour threshold is pulled dynamically from Admin Settings (see 2.8) — admin changes are reflected immediately.

---

### 4.7 Completion
**Route:** `/student/completion`
**Purpose:** The final state of the student's practicum journey. Confirms full institutional clearance and provides the Certificate of Completion.

**UI Components:**
- **Clearance Status Banner:** "Congratulations — You have completed all practicum requirements."
- **Completion Summary:** Read-only breakdown of total hours rendered, all approved documents, and the date clearance was granted.
- **Certificate of Completion Button:** `Download Certificate` — generates and downloads the Certificate of Completion as a PDF.

**Data Displayed:**
- Total hours rendered (460 or more).
- Full list of approved requirements with approval dates.
- Admin clearance date.

**Actions:**
- `Download Certificate` — Produces the official Certificate of Completion.

**Conditions / Dependencies:**
- This page is completely inaccessible until **all three** of the following conditions are simultaneously true:
  1. Verified DTR hours total **460 or more**.
  2. **100% of required documents** hold an `Approved` status.
  3. The **Admin has granted graduation clearance** via the Document Verification page (see 2.9).
- Attempting to access `/student/completion` before clearance redirects the student back to their Dashboard with a status message explaining what remains.