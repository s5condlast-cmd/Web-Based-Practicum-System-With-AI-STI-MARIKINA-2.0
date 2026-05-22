# In-Depth Architecture: Admin vs. Adviser Document Review Pipeline

This document provides a comprehensive, deep-dive explanation of the distinct roles, interfaces, UI components, and technical workflows established in the Practicum Management System for the document review process.

The fundamental architectural principle is **Separation of Concerns**:
1. **Admin Pipeline**: Focuses purely on data consistency, grammar, typography, and professional formatting.
2. **Adviser Pipeline**: Focuses purely on academic assessment, pedagogical validity, and curriculum alignment.

---

## 🛡️ The Admin Verification Pipeline

The Admin acts as the gatekeeper. Their objective is to ensure that a student's document is professionally readable and compliant with strict formatting standards before an academic adviser ever sees it. This prevents advisers from wasting time correcting spelling mistakes.

### 1. The Entry Point: `AdminReviewSession`
When an Admin opens a submitted practicum journal, they land on the `AdminReviewSession` component.
- **Visual Structure**: The screen is split. The left side previews the document (via a mock PDF/Text viewer), and the right side displays the **AI Grammar Checker**.
- **AI Auto-Scan (`AIGrammarPanel`)**: This panel actively scans the raw text. Instead of pedagogical insights, it searches for:
  - **Spelling and Grammar**: Basic typos and syntax errors.
  - **Data Consistency**: Ensures company names match institutional records (e.g., flagging "TechCorp" to be corrected to "TechCorp Solutions Inc.").
  - **Formatting**: Capitalization rules, especially for technical stacks (e.g., ensuring "node.js" is flagged to be corrected to "Node.js").
- **Action Buttons**: The Admin can click **"Admin Edit"** to correct the document, or **"Pass to Adviser"** if the document requires no further formatting changes.

### 2. The Editing Engine: `AdminDocumentEditor`
When the Admin clicks "Admin Edit", they are navigated to a completely new, dedicated full-screen page (`/admin/documents/:id/edit`).
- **Focus Mode Design**: The UI removes sidebar navigation and complex panels, presenting a clean, white (or dark gray in dark mode) central column resembling a Google Doc.
- **Pinned Metadata Header**: The top of the document features an un-editable header containing vital context (Student Name, Course, Host Company, Period). This ensures the Admin never loses context of whose document they are editing.
- **Editable Content (`contentEditable`)**: The core journal text is wrapped in a `div` with `contentEditable={true}`. The Admin can freely type, delete, format, or restructure the text just like in a standard word processor.

### 3. The AI Inline Correction Pop-up
The defining feature of the `AdminDocumentEditor` is its interactive AI micro-UI.
- **Universal Word Selection**: By clicking on *any* single word in the text body, the application calculates the word's bounding box and anchors a fixed-position popup exactly `4px` beneath it.
- **Contextual Recommended Words**: The pop-up dynamically generates suggestions based on the clicked word. If the Admin clicks an misspelled word or an unofficial company abbreviation, the AI provides 1-2 click-to-replace button suggestions.
- **Speech-to-Text Module**: A built-in microphone button allows hands-free editing. 
  - *Interaction*: Clicking the mic sets a "Listening..." state. The Admin speaks the correction, it populates a small input field, and clicking "Apply" injects the spoken text directly into the document, replacing the originally clicked word.

### 4. The Hand-off: "Pass to Adviser"
Once the Admin is satisfied that the document is perfectly formatted:
- They click "Save & Return" from the Editor.
- Back on the `AdminReviewSession`, they click "Pass to Adviser".
- **Internal Note System**: A modal appears allowing the Admin to write an internal, staff-only note (e.g., *"Formatted the company names, but the content seems a bit thin."*).
- The document state transitions, and it appears in the Adviser's dashboard.

---

## 🎓 The Adviser Evaluation Pipeline

The Adviser enters the pipeline under the assumption that the document is already grammatically flawless. Their interface is designed strictly for reading comprehension and academic grading.

### 1. The Entry Point: `DocumentReviewSession`
When an Adviser opens the forwarded journal, they see a UI that deliberately lacks text-editing tools.
- **Read-Only Interface**: The document is displayed in a clean viewer intended strictly for reading. The Adviser cannot alter the student's text, preserving the academic integrity of the original submission.
- **AI Content Insight Panel (`ContentInsightPanel`)**: This replaces the Admin's Grammar panel. It is a highly specialized dashboard that analyzes the *meaning* of the text.

### 2. Deep Pedagogical AI Analysis
The `ContentInsightPanel` provides three core metrics to assist the Adviser's grading:
- **Curriculum Alignment**: A percentage score evaluating how well the student's described tasks match their degree program (e.g., a BSIT student doing database optimization vs. making coffee).
- **Sentiment & Engagement**: Analyzes the tone of the journal. Is the student writing proactively and demonstrating learning? Or are they expressing frustration, confusion, or a lack of meaningful tasks?
- **Extracted Key Learnings**: The AI automatically pulls out bullet points of the hard skills (e.g., PostgreSQL, React) and soft skills (e.g., Agile workflow adaptation) mentioned in the text, allowing the Adviser to quickly grasp the document's substance.

### 3. The Academic Action Workflow
Based on the AI's pedagogical insights and their own reading, the Adviser takes terminal action:
- **Approve**: The document is accepted, marking that journal milestone as complete for the student.
- **Return for Revision**: If the content is lacking (e.g., poor curriculum alignment, inadequate detail), the Adviser writes specific academic feedback and bounces the document back to the student. 
- *Crucially, if the document is returned to the student, upon re-submission, it must go through the Admin Verification Pipeline first before reaching the Adviser again.*

---

## 🔄 The Complete Loop

```mermaid
graph TD
    A[Student Submits Journal] --> B(Admin Review Session)
    
    subgraph Admin Pipeline
    B --> C{AI Formatting Scan}
    C -->|Issues Detected| D[Admin Document Editor]
    D --> E[Inline Word Pop-ups]
    E -->|Speech-to-Text / Recommend| D
    D -->|Save| C
    C -->|Clean| F[Pass to Adviser]
    end
    
    F --> G(Adviser Review Session)
    
    subgraph Adviser Pipeline
    G --> H{AI Content Insights}
    H -->|Curriculum Alignment| I[Pedagogical Review]
    H -->|Sentiment Analysis| I
    H -->|Extracted Learnings| I
    
    I --> J{Final Decision}
    J -->|Approve| K((Journal Accepted))
    J -->|Return for Revision| L[Send back to Student]
    end
    
    L -.-> A
```

1. **Student** submits raw journal.
2. **Admin** receives it. Views grammar errors via `AIGrammarPanel`.
3. **Admin** opens `AdminDocumentEditor`. Edits freely, uses Speech-to-Text and AI Word Recommendations to sanitize the text.
4. **Admin** saves and clicks "Pass to Adviser", appending an internal note.
5. **Adviser** receives a clean, readable document.
6. **Adviser** reviews the deep meaning via the `ContentInsightPanel` (Alignment, Sentiment, Learnings).
7. **Adviser** approves the document, fulfilling the academic requirement.
