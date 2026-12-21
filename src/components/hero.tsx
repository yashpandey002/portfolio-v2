import Image from "next/image";
import { Fragment } from "react";

const LINES = [
  "I architect features, instruct AI agents",
  "to write code and verify it by naked eyes",
];

// Each word is its own span so the football can jolt the words it lands on.
function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i, all) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: static text, order never changes
    <Fragment key={i}>
      <span className="w">{word}</span>
      {i < all.length - 1 ? " " : null}
    </Fragment>
  ));
}

export function Hero() {
  return (
    <section className="panel" id="home" aria-label="Home">
      <div className="hin">
        <div className="who">
          <Image
            className="av"
            src="/yp.svg"
            alt="Illustrated portrait of Yash Pandey"
            width={80}
            height={80}
            priority
          />
          <div>
            <h2>Yash Pandey</h2>
            <div className="meta">
              <span className="role">
                Founding Engineer at{" "}
                <Image
                  src="/qwikbuild.png"
                  alt="QwikBuild"
                  width={73}
                  height={20}
                />
              </span>
            </div>
          </div>
        </div>
        <h1 id="hl">
          <Words text={LINES[0]} />
          <br /> <Words text={LINES[1]} />
        </h1>
        <div className="cta">
          <a className="btn pri" href="#work">
            View Work{" "}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a className="btn sec" href="#contact">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
