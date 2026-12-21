"use client";

import { useState } from "react";

export function About() {
  // on mobile the copy is cut short behind "Read more"; on desktop it is all shown
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="sect" id="about" aria-label="About">
      <div className="side">
        <h2 className="label">about</h2>
      </div>
      <div>
        <p className="big">
          Hey, I&apos;m Yash, a software{" "}
          <span data-perch="about">developer</span> based in Bengaluru, India.{" "}
          <span>
            I&apos;ve always been curious about why things work the way they do
            and loved going down the rabbit hole.
          </span>
        </p>
        <div className={expanded ? "cols open" : "cols"} id="about-more">
          <p>
            Back in the day when I was a kid having a Computer with Core 2 Duo
            Processor, 2 GB of RAM, and plenty of limitations, getting things to
            work wasn&apos;t always straightforward. What started as trying to
            get games running
            <span className="more">
              {" "}
              turned into hours of troubleshooting, exploring hardware,
              reinstalling Windows, creating bootable USBs, and figuring out
              what was happening under the hood. I realized I genuinely enjoyed
              the process of breaking things down and making them work.
            </span>
          </p>
          <p className="more">
            Eventually, when I wrote my first program and saw it run, I had that
            same feeling all over again:{" "}
            <em>&quot;Oh, so that&apos;s how this works.&quot;</em> That
            curiosity has stayed with me ever since, driving me to build web
            applications, explore systems, and understand the fundamentals
            behind the abstractions.
          </p>
          <button
            type="button"
            className="readmore"
            aria-expanded={expanded}
            aria-controls="about-more"
            onClick={() => setExpanded(true)}
          >
            Read more
          </button>
        </div>
      </div>
    </section>
  );
}
