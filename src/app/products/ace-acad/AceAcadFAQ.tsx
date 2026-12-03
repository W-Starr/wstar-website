"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./aceacad.module.css";

interface FAQItem {
    question: string;
    answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
    { question: "How can I use Ace-Acad?", answer: "Install the Android app from Google Play or open the web app using the links on this page." },
    { question: "Can I study offline?", answer: "On Android, download available course materials while connected so you can revisit them offline. You need a connection for new content and syncing." },
    { question: "Where can I find my course?", answer: "Open the study library to see the courses and materials currently available." },
];

export default function AceAcadFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className={styles.faqList}>
            {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                    <div key={item.question} className={styles.faqItem}>
                        <button
                            type="button"
                            className={styles.faqQuestion}
                            onClick={() => setOpenIndex(isOpen ? null : index)}
                            aria-expanded={isOpen}
                        >
                            <span>{item.question}</span>
                            <ChevronDown
                                size={18}
                                className={`${styles.faqChevron} ${isOpen ? styles.faqChevronOpen : ""}`}
                            />
                        </button>
                        {isOpen && <p className={styles.faqAnswer}>{item.answer}</p>}
                    </div>
                );
            })}
        </div>
    );
}
