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
          {/* 1x screens get a copy with slightly thicker outlines: at 80 real
              pixels the original's fine lines blur. Retina screens get the
              original. */}
          <picture className="av-pic">
            <source media="(max-resolution: 1.49dppx)" srcSet="/yp-1x.svg" />
            <img
              className="av"
              src="/yp.svg"
              alt="Illustrated portrait of Yash Pandey"
              width={80}
              height={80}
              fetchPriority="high"
            />
          </picture>
          <div>
            <h1>Yash Pandey</h1>
            <div className="meta">
              <span className="role">
                Founding Engineer at{" "}
                <a
                  href="https://qwikbuild.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/qwikbuild.png"
                    alt="QwikBuild"
                    width={240}
                    height={66}
                    // served as-is: the optimizer's compression roughens the
                    // logo's edges, and the file is only 10 KB
                    unoptimized
                  />
                </a>
              </span>
            </div>
          </div>
        </div>
        <p id="hl">
          <Words text={LINES[0]} />
          <br /> <Words text={LINES[1]} />
        </p>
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
