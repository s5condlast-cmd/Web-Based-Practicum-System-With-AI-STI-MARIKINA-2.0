  # Comprehensive System Workflow: Student, Admin, and Adviser

  The **STI College Marikina Practicum Management System** is built on a strict, three-tier role-based architecture. Every feature, dashboard, and AI capability is purpose-built for a specific role. Documents flow from the Student's initial submission, through the Admin's formatting verification, to the Adviser's final academic evaluation.

  This document is the **master reference guide** for the entire platform.

  ---

  ## Table of Contents
  1. [System Architecture Overview](#1-system-architecture-overview)
  2. [The Student Role](#2-the-student-role)
  3. [The Admin Role](#3-the-admin-role)
  4. [The Adviser Role](#4-the-adviser-role)
  5. [Shared Components & AI Modules](#5-shared-components--ai-modules)
  6. [Complete Route Map](#6-complete-route-map)
  7. [Full Document Lifecycle Flowchart](#7-full-document-lifecycle-flowchart)

  ---

  ## 1. System Architecture Overview

  ### Design System
  - **Visual Language**: Monochrome (black, white, zinc) — no semantic colors. State is conveyed through icons, labels, and badges rather than color coding.
  - **Typography**: System font stack with bold uppercase tracking for labels, semibold for headings.
  - **Animations**: Powered by `motion/react` (Framer Motion) for staggered reveals, collapsible panels, and micro-interactions.
  - **Icons**: `lucide-react` icon library used consistently across all roles.
  - **Component Library**: Custom `Card`, `Badge`, `Button`, `Input`, `StatCard`, and `Skeleton` components in `src/components/ui/`.

  ### Authentication & Routing
  - Role-based login at `/login` with three roles: `student`, `admin`, `adviser`.
  - `ProtectedRoute` wrapper enforces role-gating on every route group.
  - Session persisted via `localStorage` (`practicum_session`).
  - Password recovery flow at `/forgot-password`.

  ---

  ## 2. The Student Role (The Creator)

  **Purpose**: The student is the originator of all practicum documents. Their interface keeps them on track with milestones, hours, and document submissions.

  ### 2.1 Student Dashboard (`/student`)
  **File**: `src/pages/student/StudentDashboard.tsx`

  The dashboard is the student's home screen. It displays:

  #### Overall Progress Bar
  - A horizontal progress bar showing `X%` completion based on how many of the 10 total requirements have been approved.
  - Formula: `completedCount / totalRequirements * 100`.

  #### Requirements Grid (10 Items, 3 Phases)
  Documents are organized into three lifecycle phases displayed in a responsive grid (2 → 3 → 5 columns):

  | Phase | Document | Description |
  |-------|----------|-------------|
  | **Before OJT** | Resume | Student's professional profile |
  | **Before OJT** | Consent (Letter of Consent) | Parental/guardian authorization |
  | **Before OJT** | MOA (Memorandum of Agreement) | Legal contract between STI and the host company |
  | **Before OJT** | Endorsement | Official deployment authorization from the school |
  | **In OJT** | Journal | Periodic reflections (Prelim, Midterm, Pre-finals, Finals) |
  | **In OJT** | DTR (Daily Time Record) | Time tracking sheets |
  | **In OJT** | Training Plan | Structured learning objectives |
  | **Final** | Evaluation | Performance assessment (locked until OJT complete) |
  | **Final** | Recognition | Completion acknowledgment (locked) |
  | **Final** | Certification | Official certificate of completion (locked) |

  Each card shows:
  - An **icon** representing the document type
  - A **status indicator**: ✓ Done, ⏳ Pending, 🔒 Locked, or In Progress
  - Clicking any card navigates to its dedicated page

  #### Next Step Card
  - Highlights the most urgent pending action (e.g., "Upload Endorsement Letter")
  - Shows an "Action Required" badge and a "Go to Submission" button

  #### Progress Summary Card
  - Dark inverted card showing `X%` with animated progress bar
  - Shows `N of 10 verified` count

  #### Recent Activity Timeline
  - Chronological feed of recent events (e.g., "Resume approved by Dr. Smith — 2 days ago")
  - Visual dot indicators: filled for completed, hollow for pending

  ### 2.2 Student Document Pages

  Each document type has its own dedicated page:

  | Route | File | Key Features |
  |-------|------|--------------|
  | `/student/resume` | `Resume.tsx` | Upload/view resume document |
  | `/student/consent` | `LetterOfConsent.tsx` | Parental consent form |
  | `/student/moa` | `MOA.tsx` | MOA document management |
  | `/student/endorsement` | `Endorsement.tsx` | Endorsement letter submission (24KB — most complex student page) |
  | `/student/journal` | `Journal.tsx` | Journal writing with AI dictation |
  | `/student/dtr` | `DTR.tsx` | Daily time record entry |
  | `/student/training-plan` | `TrainingPlan.tsx` | Training plan submission |
  | `/student/evaluation` | `Evaluation.tsx` | Final performance evaluation |
  | `/student/completion` | `Completion.tsx` | Recognition & certification |

  ### 2.3 Journal Page (Deep Dive)
  **File**: `src/pages/student/Journal.tsx`

  The journal is the most interactive student page. Key features:

  - **Four Academic Milestones**: Tabs for `Prelim`, `Midterm`, `Pre-finals`, `Finals`
  - **Submission History Table**: Shows each term's submission date and status (Approved / Pending / Missing)
  - **AI-Assisted Writing**:
    - **Dictation Mode**: Click the microphone to record speech → AI generates two summary variations (A and B) → student picks one to append
    - **Refine Mode**: Click "Improve" on existing text → AI rewrites it with better grammar/structure → student picks a version to replace
    - The `lastAction` state determines whether the selected AI text replaces or appends to the content
  - **Direct Text Editing**: Standard textarea for manual input

  ### 2.4 The Student Feedback Loop

  When a document is returned for revision:
  1. Student receives a **notification** on the Notifications page (`/student/notifications`)
  2. The document card on the dashboard updates its status badge
  3. Student can view the specific **Review Notes** attached by the Admin or Adviser
  4. Student revises and re-submits, restarting the review cycle

  ---

  ## 3. The Admin Role (The Formatting Gatekeeper)

  **Purpose**: The Admin is the first line of defense. When a student submits a document, the Admin ensures it is grammatically correct, properly formatted, and contains accurate institutional/company data before an Adviser ever sees it.

  ### 3.1 Admin Dashboard (`/admin`)
  **File**: `src/pages/admin/AdminDashboard.tsx`

  #### Hero Statistics (4 Cards)
  | Stat | Description |
  |------|-------------|
  | Students Deployed | Total students actively in OJT (142) with trend indicator |
  | Seeking Company | Students still in the pre-deployment phase (38) |
  | Active Advisers | Number of advisers currently managing students (8) |
  | Pending Legal Docs | Documents awaiting admin verification (14) |

  #### Batch 2025 Deployment Funnel
  A three-stage animated funnel showing the institution's deployment pipeline:
  1. **Pre-OJT (Processing Documents)**: 38/180 students — preparing Resume, Consent, MOA, Endorsement
  2. **Deployed (Logging Hours)**: 115/180 students — actively working and submitting DTRs/Journals
  3. **Completed (Pending Final Evaluation)**: 27/180 students — reached required hours

  Each stage has an animated progress bar with a staggered reveal. A trend insight at the bottom provides contextual analysis (e.g., "Deployment rate is 15% ahead compared to last semester").

  #### Critical Action Items
  Prioritized alert cards with severity-based styling:
  - **Adviser Overload**: "Dr. Sarah Johnson has 45 assigned students (Limit is 30)" → Rebalance
  - **Pending Legal Reviews**: "14 MOAs are awaiting Admin verification" → Review Now
  - **Missing Evaluations**: "5 deployed students have passed 460 hours without final evaluation" → Send Reminder

  #### Quick Management
  Shortcut buttons for common admin tasks:
  - Register New Student
  - Upload New Template
  - Audit System Logs

  ### 3.2 Admin Sidebar Navigation
  The admin sidebar provides access to:
  | Menu Item | Route | Description |
  |-----------|-------|-------------|
  | Dashboard | `/admin` | Main overview |
  | Monitoring | `/admin/monitoring` | At-risk students and compliance |
  | User Management | `/admin/users` | Manage all system users |
  | Documents | `/admin/documents` | Global document verification queue |
  | Templates | `/admin/templates` | Manage official practicum templates |
  | Reports | `/admin/reports` | System-wide analytics |
  | Announcements | `/admin/announcements` | Broadcast messages |
  | Settings | `/admin/settings` | System configuration |

  ### 3.3 Monitoring Page (`/admin/monitoring`)
  **File**: `src/pages/admin/Monitoring.tsx`

  Three-column layout providing institutional oversight:

  #### Compliance Health
  Animated progress bars for:
  - MOA Completion: 92%
  - DTR Submissions: 64%
  - Journal Updates: 31%
  - Global Status badge: `stable`

  #### At-Risk Student Monitoring
  Table of students who have missed deadlines or have returned documents:
  - Shows student name, course, specific issue, and deadline
  - Filterable by tags (BSIT401, BSIT402, Batch 2026, Late DTR)

  #### Active Faculty Load
  Lists all advisers with their student count and workload status (Normal / Overloaded)

  #### Recent Alerts
  Event-driven alert cards with urgency-based left-border coloring:
  - **MOA Breach Detected**: "5 students missed the mandatory insurance filing deadline"
  - **Adviser Request**: "Prof Mike Ross requested an extension for review deadlines" with Respond/Dismiss actions

  ### 3.4 Document Verification Queue (`/admin/documents`)
  **File**: `src/pages/admin/DocumentVerification.tsx`

  A full-width table showing all documents pending admin action:

  | Column | Content |
  |--------|---------|
  | Student / Adviser | Student name, avatar, and assigned adviser |
  | Document Details | Document type, submission time, date |
  | System Status | Badge: `escalated`, `pending_legal`, `pending_admin` |
  | Admin Actions | "Begin Review" button → navigates to `AdminReviewSession` |

  ### 3.5 Admin Review Session (`/admin/documents/:id`)
  **File**: `src/pages/admin/AdminReviewSession.tsx` (430 lines)

  This is the Admin's primary workspace. It is a **split-screen** layout:

  #### Header
  - Back navigation to `/admin/documents`
  - Student metadata: Name, Course, Company, Adviser, Submission Timestamp
  - Action Buttons: **Admin Edit** and **Pass to Adviser**

  #### Left Panel — Document Viewer
  Toggle between two viewing modes:
  - **Text View** (`TextDocumentViewer`): Renders the journal body with structured sections (Objectives, Activities & Tasks, Challenges Faced) and a pinned metadata header (student name, course, company, period)
  - **Original PDF** (`PdfDocumentViewer`): Displays the uploaded PDF with page navigation

  #### Right Panel — AI Grammar Checker + Admin Notes + Final Decision

  **1. AI Grammar Panel** (`AIGrammarPanel`):
  - Click "Run Grammar Check" to trigger an AI scan
  - Displays categorized issues with severity levels:
    - **Error** (Spelling): `"recieved" → "received"`
    - **Error** (Grammar): `"the senior" → "a senior"` with explanation
    - **Warning** (Data Inconsistency): `"TechCorp Solutions" → "TechCorp Solutions Inc."`
    - **Suggestion** (Tone): Recommends more professional alternatives
  - Each issue shows: original text, suggested fix, detailed explanation, and document section
  - **Apply** / **Skip** buttons per issue
  - **Apply All Corrections** bulk action
  - Summary bar: `X errors, Y warnings, Z suggestions`

  **2. Admin Notes**:
  - Freeform textarea for review notes visible to the student
  - Character count and markdown support indicators
  - **Speech-to-Text Microphone** (bottom-right corner):
    - Click to activate → pulsing red animation → "Listening..."
    - After ~2 seconds, transcribed text appears in the textarea
    - Example: "Please ensure all company names match exactly what is registered."

  **3. Final Decision Card**:
  - **Approve & Forward**: Opens confirmation modal with adviser selection dropdown
  - **Return for Revision**: Sends document back to student with attached notes
  - **Forward to Adviser** modal: Select from a list of advisers (showing student load), add an optional forwarding note, then forward

  ### 3.6 Admin Document Editor (`/admin/documents/:id/edit`)
  **File**: `src/pages/admin/AdminDocumentEditor.tsx` (266 lines)

  A **full-screen, distraction-free** rich text editor. Accessed by clicking "Admin Edit" from the Review Session.

  #### Sticky Header
  - Back arrow → returns to Review Session
  - Title: "Admin Edit Mode" with document context subtitle
  - "Scanning Document..." indicator (animated spinner) during initial load
  - "Save & Return" button

  #### Document Metadata Header (Read-Only)
  A centered, non-editable block displaying:
  - "Practicum Journal" title
  - "Prelim Journal" subtitle
  - Grid of: Student, Course, Host Company, Period

  #### Editable Document Body
  - `contentEditable={true}` div with prose styling
  - Contains the full journal text (Objectives, Activities, Challenges)
  - On page load, AI auto-scan runs for ~2 seconds, then highlights problematic words with dashed blue underlines (e.g., `recieved`, `shadowed`)

  #### Inline Correction Pop-up
  When the admin clicks **any word** in the document:
  1. The word is auto-selected via `window.getSelection().modify()`
  2. A pop-up anchors directly at the word's bounding rectangle (`getBoundingClientRect()`)
  3. Pop-up contains:
    - **"AI Suggestion"** header
    - **Recommended Words**: Context-aware replacement buttons (e.g., `recieved` → `received`)
    - **Speech-to-Text**: Microphone button → "Listening..." → transcribed text → "Apply" button
  4. Clicking a suggestion or applying speech text uses `document.execCommand('insertText')` to replace the word inline
  5. Clicking outside the pop-up dismisses it

  ---

  ## 4. The Adviser Role (The Academic Evaluator)

  **Purpose**: The Adviser receives documents that are already grammatically clean (thanks to the Admin). Their interface is designed strictly for reading comprehension, pedagogical evaluation, and academic grading.

  ### 4.1 Adviser Dashboard (`/adviser`)
  **File**: `src/pages/adviser/AdviserDashboard.tsx`

  #### Hero Statistics (4 Cards)
  | Stat | Description |
  |------|-------------|
  | Students Assigned | Number of students under this adviser (15) |
  | Avg. Progress | Average OJT completion percentage (68%) |
  | Pending Review | Documents awaiting review (8) with "+3 today" trend |
  | Total Resolved | Documents fully processed (42) |

  #### Priority Queue
  A list of documents requiring immediate attention, sorted by urgency:
  - Shows student avatar (initials), name, document type, status badge (Urgent/Pending/In Review), and submission time
  - "Review All" button for bulk access

  #### Adviser Insights
  - **Trend Alert**: "3 students have missed DTR deadlines for two consecutive weeks."
  - **Performance Card** (dark inverted): "80% of your current cohort has submitted their industry documents. Excellent progress."

  #### Recent Notifications
  - System events feed: "System update completed — 10m ago", "New student assigned — 3h ago"

  ### 4.2 Adviser Sidebar Navigation
  | Menu Item | Route | Description |
  |-----------|-------|-------------|
  | Dashboard | `/adviser` | Main overview |
  | My Students | `/adviser/students` | Full student roster with progress tracking |
  | Review Queue | `/adviser/review` | Document review pipeline |
  | Endorsements | `/adviser/endorsements` | Endorsement management |
  | Evaluations | `/adviser/evaluations` | Company evaluation oversight |
  | Class Reports | `/adviser/class-reports` | Aggregate class analytics |

  ### 4.3 My Students Page (`/adviser/students`)
  **File**: `src/pages/adviser/MyStudents.tsx` (437 lines)

  The most data-rich adviser page. Features:

  #### Summary Cards (4 Metrics)
  - **Total Students**: 8
  - **Avg. Hours**: Calculated dynamically (e.g., 157/460)
  - **Pending Docs**: Sum of all students' pending documents
  - **At Risk**: Count of at-risk students (dark inverted card when > 0)

  #### Advanced Filters
  Two filter groups:
  - **Status**: All / On Track / Behind / At Risk (with count badges)
  - **Program**: All / BSIT401 / BSIT402
  - **Search**: Real-time text search by student name or company

  #### Student Progress Table
  Full-width table with columns:
  | Column | Content |
  |--------|---------|
  | Student | Name (bold), program code, company (subtitle), initials avatar |
  | Hours Progress | `Xh / 460h` with animated progress bar + percentage |
  | Documents | `Y/7` approved count with pending indicator |
  | Last Submission | Relative timestamp (e.g., "2 hours ago") |
  | Status | Badge: `on track`, `behind`, `at risk` |
  | Action | "Issue Endorsement" button + chevron for drill-down |

  - At-risk students have inverted (dark) avatar circles and an ⚠ icon
  - Rows are clickable → navigate to document review session
  - Staggered row reveal animations

  #### Issue Endorsement Modal
  Triggered from the table's "Issue Endorsement" button:
  - Pre-filled student info: Name, Program, Company
  - Template selector dropdown: "Standard Endorsement - IT", "Standard Endorsement - CS", "Accelerated Track"
  - "Generate & Issue to Student" action with loading state

  ### 4.4 Review Queue (`/adviser/review`)
  **File**: `src/pages/adviser/ReviewDocs.tsx`

  Tabbed interface with **Needs Review** and **History** tabs. Lists all pending documents with:
  - Student name, course, document type, submission time
  - Urgency indicators
  - AI check status per document (passed/warning/failed) with expandable details
  - Batch selection checkboxes for bulk actions
  - Click through to `DocumentReviewSession`

  ### 4.5 Adviser Document Review Session (`/adviser/review/:id`)
  **File**: `src/pages/adviser/DocumentReviewSession.tsx` (377 lines)

  Split-screen layout mirroring the admin's, but with academic-focused tools:

  #### Header
  - Student info popover (hover on ℹ icon): Name, Course, Company, Submission ID, Hours Progress
  - Action buttons: **Back**, **Adviser Edit**, **Approve Document** (dropdown with "Request Revision" and "Reject Document")

  #### Left Panel — Document Viewer
  Same dual-mode viewer as Admin (Text View / Original PDF), with annotation support for inline highlights.

  #### Right Panel — Content Insight Panel + Feedback Generator

  **1. Content Insight Panel** (`ContentInsightPanel`):
  Unlike the Admin's grammar-focused panel, this provides **pedagogical analysis** across 5 categories:

  | Category | What It Checks |
  |----------|---------------|
  | **Field Completeness** | Student name present, company name detected, supervisor name field |
  | **Spelling & Grammar** | `"recieved" → "received"`, `"seperately" → "separately"`, `"occured" → "occurred"` |
  | **Required Sections** | Objectives ✓, Activities ✓, Challenges ✓, Reflection ✗ (missing) |
  | **Date Validation** | Dates within MOA period, weekend entries flagged, no duplicates |
  | **Word Count & Density** | Total count vs. 500-word minimum, technical density percentage |

  Each category is collapsible with issue counts. Individual issues can be copied to feedback with one click. A "Manual Checks Required" disclaimer lists items AI cannot verify:
  - Font type (Arial / Times New Roman)
  - Font size (12pt)
  - Line spacing (1.5)
  - Margin correctness (1" all sides)
  - Layout alignment

  The panel supports different document types (Journal, Resume, MOA, DTR) with type-specific analysis rules.

  **2. Feedback Generator**:
  - **Voice Recording**: Microphone button to dictate feedback → AI generates two variations (A and B) → adviser selects one
  - **AI Tone Selector**: `Encouraging` / `Rigorous` / `Standard` modes
  - **Improve Button**: Takes existing feedback text and refines it with AI
  - **Direct Text Entry**: Standard textarea with markdown support
  - Final feedback is attached to the document upon approval or revision request

  ### 4.6 Adviser Document Editor (`/adviser/review/:id/edit`)
  **File**: `src/pages/adviser/AdviserDocumentEditor.tsx`

  Identical architecture to the Admin Document Editor, with key differences:

  | Feature | Admin Editor | Adviser Editor |
  |---------|-------------|----------------|
  | Header Title | "Admin Edit Mode" | "Adviser Edit Mode" |
  | Pop-up Title | "AI Suggestion" | "Review Suggestion" |
  | Recommendations Label | "Recommended Words" | "Recommended Replacement" |
  | Speech-to-Text | ✅ Included | ✅ Included |
  | Auto-Scan on Load | ✅ Highlights issues | ✅ Highlights issues |
  | Back Navigation | `/admin/documents/:id` | `/adviser/review/:id` |

  The Adviser Editor intentionally avoids heavy "AI" branding to preserve academic integrity — the focus is on human judgment assisted by subtle review suggestions.

  ---

  ## 5. Shared Components & AI Modules

  ### 5.1 Review Components (`src/components/review/`)

  | Component | Used By | Purpose |
  |-----------|---------|---------|
  | `TextDocumentViewer` | Admin + Adviser | Renders journal body with metadata header and annotation highlights |
  | `PdfDocumentViewer` | Admin + Adviser | PDF viewer with page navigation |
  | `AIGrammarPanel` | Admin only | Grammar/spelling/data consistency checker with apply/skip actions |
  | `ContentInsightPanel` | Adviser only | Pedagogical content analysis with field completeness, required sections, word count |

  ### 5.2 UI Components (`src/components/ui/`)

  | Component | Description |
  |-----------|-------------|
  | `Card` | Consistent container with title, action slot, and footer |
  | `Badge` | Status indicators: `success`, `warning`, `error`, `neutral`, `outline` |
  | `Button` | Primary, outline, secondary, and ghost variants with icon support |
  | `Input` | Form input with label and validation |
  | `StatCard` | Dashboard metric card with icon and optional trend |
  | `Skeleton` | Loading placeholder with shimmer animation |

  ### 5.3 Layout Components (`src/components/layout/`)

  | Component | Description |
  |-----------|-------------|
  | `MainLayout` | Sidebar + header wrapper with role-based navigation |
  | `ProtectedRoute` | Route guard enforcing role authentication |

  ---

  ## 6. Complete Route Map

  ### Public Routes
  | Route | Component | Description |
  |-------|-----------|-------------|
  | `/` | `LandingPage` | Public landing page |
  | `/login` | `Login` | Authentication page |
  | `/forgot-password` | `ForgotPassword` | Password recovery |

  ### Student Routes (`/student/*`)
  | Route | Component | Description |
  |-------|-----------|-------------|
  | `/student` | `StudentDashboard` | Main dashboard |
  | `/student/resume` | `Resume` | Resume management |
  | `/student/consent` | `LetterOfConsent` | Consent form |
  | `/student/moa` | `MOA` | MOA document |
  | `/student/endorsement` | `Endorsement` | Endorsement submission |
  | `/student/journal` | `Journal` | Journal writing (4 periods) |
  | `/student/dtr` | `DTR` | Time record entry |
  | `/student/training-plan` | `TrainingPlan` | Training plan |
  | `/student/evaluation` | `Evaluation` | Final evaluation |
  | `/student/completion` | `Completion` | Recognition & certification |
  | `/student/notifications` | `Notifications` | Notification center |
  | `/student/profile` | `Profile` | User profile |

  ### Admin Routes (`/admin/*`)
  | Route | Component | Description |
  |-------|-----------|-------------|
  | `/admin` | `AdminDashboard` | Main dashboard with deployment funnel |
  | `/admin/monitoring` | `Monitoring` | Compliance and at-risk monitoring |
  | `/admin/users` | `UserManagement` | User CRUD operations |
  | `/admin/documents` | `DocumentVerification` | Global verification queue |
  | `/admin/documents/:id` | `AdminReviewSession` | Document review workspace |
  | `/admin/documents/:id/edit` | `AdminDocumentEditor` | Full-text inline editor |
  | `/admin/templates` | `Templates` | Template management |
  | `/admin/reports` | `Reports` | Analytics and reports |
  | `/admin/settings` | `Settings` | System configuration |
  | `/admin/announcements` | `Announcements` | Broadcast messages |
  | `/admin/profile` | `Profile` | User profile |

  ### Adviser Routes (`/adviser/*`)
  | Route | Component | Description |
  |-------|-----------|-------------|
  | `/adviser` | `AdviserDashboard` | Main dashboard with priority queue |
  | `/adviser/students` | `MyStudents` | Student roster and progress |
  | `/adviser/review` | `ReviewDocs` | Document review queue |
  | `/adviser/review/:id` | `DocumentReviewSession` | Document review workspace |
  | `/adviser/review/:id/edit` | `AdviserDocumentEditor` | Full-text inline editor |
  | `/adviser/endorsements` | Placeholder | Endorsement management |
  | `/adviser/evaluations` | Placeholder | Company evaluations |
  | `/adviser/class-reports` | Placeholder | Class progress reports |
  | `/adviser/notifications` | `Notifications` | Notification center |
  | `/adviser/profile` | `Profile` | User profile |

  ---

  ## 7. Full Document Lifecycle Flowchart

  ```mermaid
  graph TD
      classDef student fill:#f0f0f0,stroke:#333,stroke-width:2px,color:#000;
      classDef admin fill:#d4d4d4,stroke:#333,stroke-width:2px,color:#000;
      classDef adviser fill:#e8e8e8,stroke:#333,stroke-width:2px,color:#000;
      classDef decision fill:#fff,stroke:#333,stroke-width:2px,color:#000;

      A["Student Writes & Submits Document"]:::student
      A --> B["Admin Receives in Verification Queue"]:::admin

      subgraph Admin Pipeline
          B --> C{"AI Grammar Scan"}:::decision
          C -->|Issues Found| D["Admin Opens Full-Text Editor"]:::admin
          D --> E["Click Word → Pop-up Appears"]:::admin
          E --> F["Speech-to-Text OR AI Recommended Word"]:::admin
          F --> D
          D -->|All Fixed| C
          C -->|Clean| G["Admin Writes Notes via Speech-to-Text"]:::admin
          G --> H{"Admin Final Decision"}:::decision
          H -->|Pass to Adviser| I["Select Adviser + Forward"]:::admin
          H -->|Return for Revision| J["Send Notes Back to Student"]:::admin
      end

      J -.->|Student Revises| A

      I --> K["Adviser Receives Clean Document"]:::adviser

      subgraph Adviser Pipeline
          K --> L{"Content Insight Analysis"}:::decision
          L --> L1["Field Completeness Check"]:::adviser
          L --> L2["Required Sections Check"]:::adviser
          L --> L3["Date Validation"]:::adviser
          L --> L4["Word Count & Density"]:::adviser
          L1 & L2 & L3 & L4 --> M["Adviser Reads & Evaluates"]:::adviser
          M --> M2["Optional: Adviser Edit Mode"]:::adviser
          M2 --> M3["Click Word → Review Suggestion Pop-up"]:::adviser
          M3 --> M
          M --> N["Adviser Dictates Feedback via Mic"]:::adviser
          N --> O["AI Generates 2 Feedback Versions"]:::adviser
          O --> P["Adviser Selects Version A or B"]:::adviser
          P --> Q{"Adviser Final Decision"}:::decision
          Q -->|Approve| R(("Milestone Completed & Hours Added")):::adviser
          Q -->|Request Revision| S["Send Feedback to Student"]:::adviser
      end

      S -.->|Student Must Revise| A
  ```

  ### Why This Architecture Works

  | Benefit | Explanation |
  |---------|-------------|
  | **Time Savings** | Advisers no longer act as copy-editors — they receive pre-sanitized documents |
  | **Quality Assurance** | Two-layer review (Admin formatting → Adviser content) catches more issues |
  | **Audit Trail** | Every action (scan, edit, forward, approve, reject) is logged with timestamps |
  | **AI-Assisted, Human-Controlled** | AI provides suggestions — humans make all final decisions |
  | **Role Isolation** | Each role sees only the tools relevant to their responsibility |
  | **Scalability** | Adviser workload is visible to Admins who can rebalance student assignments |
