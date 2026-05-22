# STI College Marikina - Web-Based Practicum System
## System Documentation & Application Flow

This document provides a comprehensive overview of the entire system architecture, the user roles, page-by-page functionality, and the overall lifecycle flow of a student completing their practicum.

---

## 1. Core Principles & Constraints
*   **Aesthetic (The "God Prompt"):** The system is built on a strictly monochromatic (black, white, and zinc) color palette. UI state is communicated through iconography, contrast, and clear typography rather than relying on color semantics.
*   **Data Constraints:** 
    *   Maximum practicum hours required: **460 Hours**.
    *   Maximum file upload size for any document: **50 MB**.
*   **Nomenclature:** Programs and sections are strictly standardized (e.g., `BSIT401`, `BSIT402`) to ensure absolute data integrity and clean filtering across all dashboards.
*   **AI Validation Scope:** The AI strictly pre-validates documents for **content-level issues only** (missing fields, spelling, grammar, inconsistencies). It does **not** check visual formatting (font, size, spacing, alignment), which remains the manual responsibility of the Adviser.

---

## 2. User Roles

1.  **Guest (Public):** Unauthenticated users looking for information or trying to log in.
2.  **Student:** The primary end-user. They track their 460 hours, submit documents, log daily time records, and track their practicum status.
3.  **Practicum Adviser:** A faculty member assigned to specific sections (e.g., BSIT401). They monitor their students, review and approve documents, and flag "At Risk" students.
4.  **Administrator:** The system overseer. Manages user accounts (including password resets), broadcasts announcements, uploads official document templates, and generates global system reports.

---

## 3. Page Directory & Functions

### A. Public & Authentication Pages (`/src/pages/public/` & `/src/pages/`)
*   **`LandingPage.tsx`**
    *   **Functions:** Renders the public-facing promotional interface. Displays system features, aesthetic hero sections, and provides a direct call-to-action (CTA) to route users to the login portal.
*   **`Login.tsx`**
    *   **Functions:** Unified authentication portal. Captures user credentials, verifies roles, and executes routing logic to redirect the user to their respective dashboard (Admin, Adviser, or Student). Includes error handling for invalid states.
*   **`ForgotPassword.tsx`**
    *   **Functions:** Secure, request-based password recovery form. Instead of an automated email (which poses security risks in a prototype), it captures the user's ID and submits a manual "Reset Request" directly to the Admin's queue for verification.

### B. Student Module (`/src/pages/student/`)
*   **`StudentDashboard.tsx`**
    *   **Functions:** Acts as the student's main hub. Computes and displays a dynamic progress ring comparing rendered hours to the 460-hour requirement. Lists immediate pending tasks and provides quick-action buttons to jump directly to DTR or Document Submission.
*   **`ProgressTracker.tsx`**
    *   **Functions:** Renders a step-by-step visual timeline/stepper. Tracks the student's exact phase in the practicum lifecycle (Pre-Practicum -> Rendering -> Post-Practicum), unlocking subsequent steps only when prerequisites are met.
*   **`Requirements.tsx` / `DocumentSubmission.tsx`**
    *   **Functions:** The dedicated upload interface. Allows students to drag-and-drop PDF files (Resume, Endorsement, MOA) while strictly enforcing the 50MB file limit constraint. Displays visual statuses (Pending, Approved, Rejected) for each uploaded file.
*   **`DTR.tsx` (Daily Time Record)**
    *   **Functions:** Data entry interface where students log their daily IN/OUT times. Automatically calculates rendered hours for the day and aggregates them towards the global 460-hour goal.
*   **`Journal.tsx`**
    *   **Functions:** Interface for submitting reflection journals. Requires exactly **3 entries** per semester, unlocking at 123-hour milestones (123 hrs, 246 hrs, 369 hrs). Features **Speech-to-Text Dictation** and **Generative Text Assist** to help students structure and refine their drafts.
*   **`Evaluation.tsx`**
    *   **Functions:** Specialized form where the student uploads their final, signed evaluations from their industry supervisor, a hard requirement for clearance.
*   **`Completion.tsx`**
    *   **Functions:** A celebratory, locked interface. It is only accessible once the system verifies that exactly 460 hours have been rendered and 100% of required documents hold an "Approved" state.

### C. Adviser Module (`/src/pages/adviser/`)
*   **`AdviserDashboard.tsx`**
    *   **Functions:** The command center for the faculty. Aggregates data from assigned sections to show total students handled, a queue counter of pending documents awaiting review, and a list of students currently marked "At Risk".
*   **`MyStudents.tsx`**
    *   **Functions:** A detailed, filterable data table roster. Uses sleek segmented controls to filter students by Status (On Track, Behind, At Risk) and Program (BSIT401, BSIT402). Allows the adviser to quickly see who is falling behind the hour curve.
*   **`DocumentReviewSession.tsx` / `ReviewDocs.tsx`**
    *   **Functions:** The core validation workspace. Advisers view submitted PDFs alongside an **AI Pre-Validation Audit Report** that flags content errors. Includes AI tools to **Dictate Feedback** and use a **Generative Fix** to automatically draft structural corrections. Advisers manually verify visual formatting against official templates before clicking determinative action buttons ("Approve" or "Reject").

### D. Administrator Module (`/src/pages/admin/`)
*   **`AdminDashboard.tsx`**
    *   **Functions:** The highest-level analytics overview. Displays system-wide metrics aggregating data across all programs, advisers, and students in the institution.
*   **`GlobalDocuments.tsx` / `Documents.tsx`**
    *   **Functions:** Provides the Administrator with a global, read-only institutional audit view of all submitted files across all sections. Used for high-level compliance and tracking; Admins cannot manually approve/reject documents here.
*   **`UserManagement.tsx`**
    *   **Functions:** Full CRUD (Create, Read, Update, Delete) interface for accounts. Allows Admins to provision new accounts, assign roles, and specifically approve/reject manual Password Reset requests from users.
*   **`Monitoring.tsx`**
    *   **Functions:** Global oversight roster. Similar to "My Students", but provides the Admin with a top-down view of *every* student in the system to ensure institutional compliance.
*   **`Templates.tsx`**
    *   **Functions:** A file management system for official forms. Admins upload blank institutional templates (like the official MOA or Waiver) so students always download the correct, up-to-date versions.
*   **`Announcements.tsx`**
    *   **Functions:** A broadcasting tool. Allows the Admin to type a message, select a target audience (e.g., "All BSIT401 Students"), and publish it instantly to their dashboards.
*   **`Reports.tsx`**
    *   **Functions:** The data export engine. Generates end-of-semester analytics and allows the Admin to export data (via mock CSV download) for academic auditing and archiving.
*   **`Settings.tsx`**
    *   **Functions:** Global configuration panel. Allows modification of hardcoded system constraints (e.g., updating the required hours from 460 if policies change).
*   **`DocumentVerification.tsx`**
    *   **Functions:** The final institutional checkpoint. Admins do a last-pass verification of a student's completion portfolio before officially granting graduation clearance.

### E. Shared Components
*   **`Profile.tsx`**
    *   **Functions:** User settings interface. Allows any logged-in user to view their credentials, update their avatar, or change their password.
*   **`Notifications.tsx`**
    *   **Functions:** A centralized, state-driven inbox. Renders alerts chronologically (e.g., "Your document was approved", "Password Reset Granted") and allows users to mark them as read.

---

## 4. The Application Flow (Lifecycle)

### Phase 1: Onboarding
1.  Admin uses `UserManagement.tsx` to provision accounts for Students and Advisers.
2.  Students log in (`Login.tsx`).
3.  Students navigate to `Templates.tsx` to download blank requirements.

### Phase 2: Pre-Practicum
1.  Students fill out their pre-requisite documents (Resume, Consent, Medical).
2.  Students upload these via `Requirements.tsx` (Ensuring < 50MB).
3.  Adviser is notified and uses `ReviewDocs.tsx` to approve them.
4.  Once approved, the student is cleared to begin rendering hours.

### Phase 3: The 460-Hour Practicum
1.  Students log hours in `DTR.tsx` and submit weekly narratives in `Journal.tsx`.
2.  Advisers monitor progress in `MyStudents.tsx`. If a student falls behind the expected hour curve, the system visually flags them as "Behind" or "At Risk".
3.  Admin oversees global compliance via `Monitoring.tsx`.

### Phase 4: Completion & Clearance
1.  Student reaches 460 hours.
2.  Student uploads final `Evaluation.tsx` documents.
3.  Adviser approves final requirements.
4.  Admin generates final institutional audits via `Reports.tsx`.
5.  Student gains access to `Completion.tsx` indicating full clearance.
