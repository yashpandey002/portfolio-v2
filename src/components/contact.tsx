"use client";

import { useState } from "react";
import { socials } from "@/lib/socials";

const EMAIL = "pandeyyash002@gmail.com";
const twitter = socials.find((s) => s.label === "Twitter")?.href;
const linkedin = socials.find((s) => s.label === "LinkedIn")?.href;

export function Contact() {
  const [copyLabel, setCopyLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select it");
    }
    setTimeout(() => setCopyLabel("Copy"), 1600);
  }

  return (
    <section className="blk" id="contact" aria-label="Contact">
      <div className="touch">
        <div>
          <h3>Let&apos;s Be In Touch</h3>
          <p>
            Feel free to reach out to me via{" "}
            <a href={twitter} target="_blank" rel="noopener noreferrer">
              Twitter
            </a>{" "}
            or{" "}
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{" "}
            if you have a question, or just want to say hi!
          </p>
          <button
            type="button"
            className={copyLabel === "Copy" ? "mail" : "mail copied"}
            onClick={copy}
            aria-label={`Copy email address ${EMAIL}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span className="addr">{EMAIL}</span>
            <span className="tip" aria-live="polite">
              {copyLabel}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
