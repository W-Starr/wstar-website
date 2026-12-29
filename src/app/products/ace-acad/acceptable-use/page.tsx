import styles from '../privacy/privacy.module.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Academic & AI Policy - Ace-Acad | WSTAR',
    description: 'Acceptable Use and Academic AI Policy for Ace-Acad by WSTAR, detailing academic integrity, prohibited technical conduct, and AI content transparency.',
};

export default function AcceptableUsePage() {
    return (
        <main className={`section ${styles.privacyPage}`}>
            <div className={`container ${styles.contentContainer}`}>
                <h1>Acceptable Use &amp; Academic AI Policy for Ace Acad</h1>
                <p>
                    <strong>Effective Date:</strong> August 17, 2026 <br />
                    <strong>Last Updated:</strong> December 28, 2026 <br />
                    <strong>Version:</strong> 1.2.0
                </p>

                <div className={styles.changeNote}>
                    <strong>What changed in 1.2.0:</strong> AI now reads every file that Ace-Reps and lecturers add, not only scanned ones, and says if something looks wrong. A person decides. AI never approves a file (§4.1.8).
                </div>

                <div className={styles.changeNote}>
                    <strong>What changed in 1.1.0:</strong> how AI marks your mock answers, reads photos of papers and timetables, works out simulated results and checks uploads for students&apos; personal data (§4.1); how study content is checked (§4.1.3).
                </div>

                <h2>1. Purpose &amp; Guiding Philosophy</h2>
                <p><strong>Ace Acad</strong> was created by <strong>WSTAR TECHNOLOGIES LTD</strong> (“WSTAR”) with a clear mission: to empower Nigerian university students to achieve academic excellence through structured, disciplined, and accessible study methods.</p>
                <p>This Acceptable Use and Academic AI Policy sets out the code of conduct governing your use of Ace Acad, outlines our standards for academic integrity, and establishes transparent guidelines regarding how artificial intelligence and machine learning technologies are utilized across the platform.</p>

                <h2>2. Academic Integrity &amp; Responsible Use</h2>
                <p>Ace Acad is designed to be a <strong>smart tutor and study companion in your pocket</strong> — not a shortcut to bypass genuine academic effort.</p>

                <h3>2.1 Authorized Educational Use</h3>
                <p>You may use Ace Acad to:</p>
                <ul>
                    <li>Access structured reading paths derived from your 100-level university syllabus;</li>
                    <li>Download course materials for private offline study and exam preparation;</li>
                    <li>Test your comprehension and retention using topic-based practice quizzes;</li>
                    <li>Track your academic milestones, study consistency, and course progress.</li>
                </ul>

                <h3>2.2 Prohibited Academic Misconduct</h3>
                <p>You agree <strong>NOT</strong> to use Ace Acad for any of the following prohibited activities:</p>
                <ol>
                    <li><strong>Examination Malpractice:</strong> Accessing or attempting to use Ace Acad during an active, proctored university examination, semester test, or continuous assessment where mobile devices are prohibited by institutional regulations.</li>
                    <li><strong>Plagiarism &amp; Misrepresentation:</strong> Submitting Ace Acad study outlines or quiz explanations verbatim as your own original continuous assessment (CA) assignments or laboratory reports without proper academic attribution.</li>
                    <li><strong>Impersonation:</strong> Creating accounts using another student&apos;s matriculation number, name, or email address to access unauthorized course materials or falsify quiz rankings.</li>
                </ol>

                <h2>3. Platform Security &amp; Technical Prohibitions</h2>
                <p>In accordance with the <strong>Cybercrimes (Prohibition, Prevention, etc.) Act 2015 (as amended 2024)</strong> and general cybersecurity standards, the following technical actions are strictly forbidden:</p>
                <ol>
                    <li><strong>Reverse Engineering:</strong> Decompiling, reverse engineering, disassembling, or attempting to derive the source code of the Flutter client or backend services.</li>
                    <li><strong>Automated Scraping:</strong> Using scrapers, crawlers, automated bots, or data mining tools to extract PDF files, quiz question banks, or user directories.</li>
                    <li><strong>API Exploitation &amp; Tampering:</strong> Intercepting, manipulating, or spoofing network packets, REST calls, or Cloud Firestore requests to falsely mark topics complete or alter quiz scores.</li>
                    <li><strong>Denial of Service &amp; Interference:</strong> Executing stress tests, denial-of-service attacks, or actions that degrade service performance for other students.</li>
                    <li><strong>Malicious Content:</strong> Uploading or transmitting malicious scripts, trojans, or corrupted files through our feedback or communication channels.</li>
                </ol>

                <h2>4. Artificial Intelligence &amp; Educational Data Transparency</h2>

                <h3>4.1 How AI is Used in Ace Acad</h3>
                <ol>
                    <li><strong>Study content:</strong> Study paths, study guides, flashcards and practice questions are written by AI from each course&apos;s lecture notes and past questions. Scanned pages are read from their images.</li>
                    <li><strong>Real and AI-written questions:</strong> Mock exams are built mostly from real past questions, weighted towards the latest papers, with some new questions in the same style. AI-written practice is kept separate from real past questions.</li>
                    <li><strong>Checks:</strong> Every topic must be traced to the pages it came from; a course whose content cannot be traced well enough is not published rather than guessed. Content built from an Ace-Rep&apos;s upload is checked by an Ace-Rep before the class sees it. Not every item is reviewed by a person.</li>
                    <li><strong>Ace, the AI tutor:</strong> answers your questions from your course&apos;s study guide. Its answers are written instantly and are not checked by a person.</li>
                    <li><strong>Reading photos:</strong> when a lecturer snaps a test paper or you snap a timetable, AI reads it for you to check before saving.</li>
                    <li><strong>Marking mock exams:</strong> Ace marks your typed or photographed answers against the marking guide and shows what it read from your photos. It can misread handwriting or mark wrongly.</li>
                    <li><strong>Simulated results:</strong> assume you write each test and exam the way you wrote their latest mocks. They are practice estimates, not predictions of your real result.</li>
                    <li><strong>Checking uploads:</strong> files that Ace-Reps and lecturers add are read by AI before they are shared. It looks for students&apos; personal data, files in the wrong course and pages that can&apos;t be read. If something looks wrong, a person decides. AI never approves a file.</li>
                </ol>

                <h3>4.2 Limitations &amp; Student Verification Responsibilities</h3>
                <ol>
                    <li><strong>Informational Nature:</strong> AI-assisted study guides and quiz explanations are provided for educational review and practice only.</li>
                    <li><strong>Independent Verification:</strong> While we strive for absolute accuracy, probabilistic AI systems can occasionally generate inaccuracies or outdated information. Students are responsible for cross-referencing critical definitions, formulas, and examination dates with official faculty lecturers and prescribed university textbooks.</li>
                    <li><strong>No Substitute for Institutional Instruction:</strong> Ace Acad outputs do not constitute official academic verdicts, grades, or institutional endorsements from university senate boards.</li>
                </ol>

                <h2>5. Violations, Moderation &amp; Enforcement</h2>
                <p>WSTAR actively monitors platform stability and investigates reported violations of this Policy:</p>
                <ol>
                    <li><strong>Investigation:</strong> We reserve the right to review account activity, telemetry logs, and submitted feedback where misuse or security breaches are suspected.</li>
                    <li>
                        <strong>Penalties:</strong> Violations of this Policy may result in:
                        <ul>
                            <li>Formal written warning;</li>
                            <li>Immediate suspension or permanent termination of your Ace Acad account;</li>
                            <li>Purging of falsified study progress or quiz scores;</li>
                            <li>Referral to university disciplinary boards or law enforcement agencies where criminal cyber offenses (e.g., hacking, system tampering, examination fraud) have occurred.</li>
                        </ul>
                    </li>
                </ol>

                <h2>6. Reporting Violations &amp; Inquiries</h2>
                <p>To report academic misuse, system vulnerabilities, or copyright concerns:</p>
                <ul>
                    <li><strong>Email:</strong> <code>support@wstartech.ng</code> / <code>security@wstartech.ng</code></li>
                    <li><strong>Address:</strong> WSTAR TECHNOLOGIES LTD, Ahmadu Bello University, Zaria, Kaduna State, Nigeria</li>
                </ul>
            </div>
        </main>
    );
}
