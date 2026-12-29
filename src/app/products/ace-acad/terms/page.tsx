import styles from '../privacy/privacy.module.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service - Ace-Acad | WSTAR',
    description: 'Terms of Service for Ace-Acad by WSTAR, governing user eligibility, academic integrity, copyright fair dealing, and platform usage.',
};

export default function TermsOfServicePage() {
    return (
        <main className={`section ${styles.privacyPage}`}>
            <div className={`container ${styles.contentContainer}`}>
                <h1>Terms of Service for Ace Acad</h1>
                <p>
                    <strong>Effective Date:</strong> August 17, 2026 <br />
                    <strong>Last Updated:</strong> October 3, 2026 <br />
                    <strong>Version:</strong> 1.1.0
                </p>

                <div className={styles.changeNote}>
                    <strong>What changed in 1.1.0:</strong> the company is named in full (WSTAR TECHNOLOGIES LTD); you agree in the app by ticking &quot;I have read and agree&quot;, and the app asks again whenever these Terms, the Privacy Policy or the Academic &amp; AI Policy change (§12); mock marking and simulated results are practice estimates (§4).
                </div>

                <h2>1. Agreement to Terms</h2>
                <p>These Terms of Service (“Terms”) constitute a legally binding agreement between you (“User”, “Student”, or “you”) and <strong>WSTAR TECHNOLOGIES LTD</strong> (“WSTAR”, World of Science, Technology, Advancement &amp; Research”, “we”, “us”, or “our”), governing your access to and use of the <strong>Ace Acad</strong> mobile application, website, and related academic tools (collectively, the “Service”).</p>
                <p>By downloading, installing, registering for, or using Ace Acad, you confirm that you have read, understood, and agree to be bound by these Terms and our <a href="https://www.wstartech.ng/products/ace-acad/privacy">Privacy Policy</a> and <a href="https://www.wstartech.ng/products/ace-acad/acceptable-use">Acceptable Use &amp; Academic AI Policy</a>. You agree in the app by ticking &quot;I have read and agree&quot; when you create your account. If you do not agree with these Terms, you must not access or use the Service.</p>

                <h2>2. Eligibility &amp; Age Affirmation</h2>
                <ol>
                    <li><strong>Target Audience:</strong> Ace Acad is designed as a study companion and revision platform for university undergraduate students.</li>
                    <li>
                        <strong>Age Thresholds:</strong>
                        <ul>
                            <li>If you are <strong>18 years of age or older</strong>, you represent that you have the legal capacity to enter into a binding contract under Nigerian law.</li>
                            <li>If you are <strong>between 16 and 17 years of age</strong> (a common age bracket for 100-Level undergraduates in Nigeria), you represent and warrant that you have obtained the permission of your parent or legal guardian to create an account and agree to these Terms in accordance with Section 31 of the Nigeria Data Protection Act 2023.</li>
                            <li>The Service is not intended for or directed to individuals under <strong>13 years of age</strong>.</li>
                        </ul>
                    </li>
                </ol>

                <h2>3. User Accounts &amp; Security</h2>
                <ol>
                    <li><strong>Account Registration:</strong> To access personalized study paths and quizzes, you must register an account by providing accurate and complete information, including your full name, email address, faculty, department, and year of admission.</li>
                    <li><strong>Account Security:</strong> You are responsible for safeguarding your login credentials (password and Google OAuth sessions). You agree not to share your account with third parties and to notify us immediately at <code>support@wstartech.ng</code> of any unauthorized access or security breach.</li>
                    <li><strong>Accuracy of Information:</strong> You agree to maintain accurate profile information. Creating fraudulent accounts or impersonating another student or university staff member is strictly prohibited.</li>
                </ol>

                <h2>4. Academic Nature of Service &amp; Disclaimers</h2>
                <ol>
                    <li><strong>Supplemental Study Aid:</strong> Ace Acad is an independent academic productivity tool designed to help students structure their study sessions, review core course concepts, and test their understanding.</li>
                    <li><strong>Not Officially Endorsed by Universities:</strong> Unless explicitly stated under an executed institutional agreement, Ace Acad is an independent technology product developed by WSTAR and is <strong>not officially affiliated with, endorsed by, or sponsored by Ahmadu Bello University (ABU), Zaria</strong>, or any other educational institution.</li>
                    <li><strong>No Academic Guarantee:</strong> While Ace Acad is designed to improve study efficiency, we do not guarantee specific academic grades, examination scores, class of degree, or university admission outcomes. Your academic performance depends on your individual effort, university attendance, and institutional evaluations.</li>
                    <li><strong>Practice Estimates:</strong> Mock exams, Ace&apos;s marking of your mock answers and simulated GPA/CGPA results are practice estimates. They do not predict your actual examination papers or results.</li>
                    <li><strong>Accuracy of Content:</strong> While we strive to maintain high-quality, pre-vetted educational materials and quiz explanations, errors may occasionally occur. Ace Acad study materials should be used as a supplement to, and not a replacement for, official university lectures, approved course syllabi, and lecturer instructions.</li>
                </ol>

                <h2>5. Acceptable Use &amp; Prohibited Conduct</h2>
                <p>You agree to use Ace Acad strictly for lawful, educational, and personal study purposes. You agree <strong>NOT</strong> to:</p>
                <ol>
                    <li><strong>Academic Dishonesty:</strong> Use the application to engage in examination malpractice, impersonation, or academic fraud during official university tests or exams.</li>
                    <li><strong>Reverse Engineering &amp; System Tampering:</strong> Decompile, reverse engineer, disassemble, modify, or create derivative works of the Flutter application binary, REST APIs, or Firestore database structures, pursuant to Section 6 of the <strong>Cybercrimes (Prohibition, Prevention, etc.) Act 2015 (as amended 2024)</strong>.</li>
                    <li><strong>Automated Scraping &amp; Extraction:</strong> Use bots, scrapers, crawlers, or automated scripts to scrape, extract, or bulk-download PDF courseware, quiz questions, or user data from our servers.</li>
                    <li><strong>Platform Disruption:</strong> Interfere with or disrupt the integrity, security, or availability of the Service, or attempt to gain unauthorized access to backend servers, accounts, or networks.</li>
                    <li><strong>Harmful Content:</strong> Transmit viruses, worms, malware, or malicious code through the app or feedback forms.</li>
                    <li><strong>Commercial Resale:</strong> Sell, rent, lease, redistribute, or commercially exploit any content, study paths, quizzes, or materials downloaded from Ace Acad without our express written permission.</li>
                </ol>

                <h2>6. Intellectual Property Rights &amp; Copyright</h2>

                <h3>6.1 WSTAR Intellectual Property</h3>
                <p>The Ace Acad brand, logo, app design, visual interfaces, compilation, code, database schemas, and original study paths authored by WSTAR are the exclusive intellectual property of WSTAR and are protected under Nigerian copyright, trademark, and intellectual property laws.</p>

                <h3>6.2 Educational Course Materials &amp; Fair Dealing</h3>
                <p>Course materials provided through Ace Acad (such as lecture summaries, reference notes, and study outlines) are curated for educational review, private study, and research in accordance with the fair dealing provisions (Sections 20–27) of the <strong>Nigerian Copyright Act 2022</strong>.</p>

                <h3>6.3 Notice and Takedown Procedure (Copyright Act 2022, Part VII)</h3>
                <p>WSTAR respects the intellectual property rights of lecturers, authors, and publishers. If you believe that any material available on Ace Acad infringes your copyright, you may submit a formal Notice of Infringement to our Designated Copyright Agent containing:</p>
                <ol>
                    <li>Identification of the copyrighted work claimed to have been infringed;</li>
                    <li>Identification of the specific material on Ace Acad to be removed (with course code and file name);</li>
                    <li>Your contact details (full name, address, telephone number, and email);</li>
                    <li>A statement of good-faith belief that use of the material is not authorized by the copyright owner, its agent, or the law;</li>
                    <li>A statement made under penalty of perjury that the information is accurate and that you are authorized to act on behalf of the copyright owner.</li>
                </ol>
                <p>
                    <strong>Designated Copyright Agent:</strong> <br />
                    Legal &amp; Copyright Division, WSTAR TECHNOLOGIES LTD <br />
                    Email: <code>copyright@wstartech.ng</code> / <code>support@wstartech.ng</code> <br />
                    Address: Ahmadu Bello University, Zaria, Kaduna State, Nigeria
                </p>
                <p>Upon receipt of a valid notice, we will expeditiously remove or disable access to the challenged material in accordance with statutory safe harbor protocols.</p>

                <h2>7. Subscriptions, Fees &amp; Billing</h2>
                <ol>
                    <li><strong>Free Minimum Viable Product (MVP):</strong> Ace Acad is currently provided to students <strong>100% free of charge</strong>.</li>
                    <li><strong>Future Premium Tiers:</strong> If WSTAR introduces optional premium features, advanced AI study packs, or subscription tiers in future releases, full pricing will be disclosed transparently in Nigerian Naira (NGN) prior to purchase in compliance with Section 115 of the <strong>Federal Competition and Consumer Protection Act 2018 (FCCPA)</strong>. No recurring charges will be initiated without your affirmative opt-in consent.</li>
                </ol>

                <h2>8. Offline Functionality &amp; Storage</h2>
                <ol>
                    <li><strong>Offline Availability:</strong> Once course materials and quizzes are downloaded to your local device, core study sessions operate offline without requiring active internet connectivity.</li>
                    <li><strong>Device Storage:</strong> Downloaded files are stored in your device’s private internal storage. You are responsible for ensuring that your device has sufficient free storage space to download course files.</li>
                    <li><strong>Data Management:</strong> You may delete local course files at any time via the in-app Download Manager.</li>
                </ol>

                <h2>9. Account Suspension &amp; Termination</h2>
                <ol>
                    <li><strong>Termination by You:</strong> You may terminate your account at any time using the in-app &quot;Delete Account&quot; feature under Settings or by submitting a deletion request at <a href="https://www.wstartech.ng/products/ace-acad/account-deletion">https://www.wstartech.ng/products/ace-acad/account-deletion</a>.</li>
                    <li><strong>Suspension or Termination by Us:</strong> We reserve the right to suspend or terminate your account immediately, without prior notice, if you breach these Terms, violate the Cybercrimes Act, engage in unauthorized scraping, or misuse the platform.</li>
                    <li><strong>Effect of Termination:</strong> Upon termination, your right to access the Service will immediately cease, and your personal data will be purged in accordance with our Data Retention Schedule and Privacy Policy.</li>
                </ol>

                <h2>10. Disclaimers &amp; Limitation of Liability</h2>
                <ol>
                    <li><strong>&quot;AS IS&quot; and &quot;AS AVAILABLE&quot;:</strong> To the maximum extent permitted under applicable Nigerian law, Ace Acad is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind, whether express, implied, or statutory, including warranties of merchantability, fitness for a particular academic purpose, or non-infringement.</li>
                    <li><strong>Limitation of Liability:</strong> In no event shall WSTAR, its founders, officers, developers, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of study data, device failure, academic exam outcomes, or internet service provider costs, arising out of or related to your use of or inability to use the Service.</li>
                    <li><strong>Aggregate Liability:</strong> To the extent permitted by law, WSTAR’s total aggregate liability for any claims arising out of these Terms shall not exceed the amount paid by you to Ace Acad in the twelve (12) months preceding the claim (or ₦5,000 NGN if using the free service).</li>
                </ol>

                <h2>11. Governing Law &amp; Dispute Resolution</h2>
                <ol>
                    <li><strong>Governing Law:</strong> These Terms and any dispute arising from your use of Ace Acad shall be governed by and construed in accordance with the <strong>laws of the Federal Republic of Nigeria</strong>.</li>
                    <li><strong>Amicable Settlement:</strong> If any dispute or controversy arises between you and WSTAR, the parties agree to first attempt to resolve the matter amicably through good-faith negotiation by contacting <code>legal@wstartech.ng</code>.</li>
                    <li><strong>Jurisdiction:</strong> If the dispute cannot be resolved amicably within thirty (30) days, it shall be submitted to the exclusive jurisdiction of the competent courts located in <strong>Kaduna State, Nigeria</strong>.</li>
                </ol>

                <h2>12. Modifications to Terms and Policies</h2>
                <p>We may update these Terms, the Privacy Policy or the Acceptable Use &amp; Academic AI Policy. When we do, we raise the document&apos;s version number and update its &quot;Last Updated&quot; date, and the next time you open Ace Acad the app shows you what changed, lets you read the full text, and asks you to agree before you continue.</p>
                <p>If you do not agree to an updated document, you may sign out, or delete your account in the app (More &gt; Delete Account). You can see which version of each document you agreed to, and when, under More &gt; Your agreements. We keep a record of each agreement (document, version, time and where in the app) with your account.</p>

                <h2>13. Contact Information</h2>
                <p>If you have any questions or notices regarding these Terms, please contact us:</p>
                <p>
                    <strong>WSTAR TECHNOLOGIES LTD</strong> <br />
                    Ahmadu Bello University, Zaria, Kaduna State, Nigeria <br />
                    Email: <code>support@wstartech.ng</code> / <code>wstar5552@gmail.com</code> <br />
                    Legal Inquiries: <code>legal@wstartech.ng</code> <br />
                    Website: <a href="https://www.wstartech.ng">https://www.wstartech.ng</a>
                </p>
            </div>
        </main>
    );
}
