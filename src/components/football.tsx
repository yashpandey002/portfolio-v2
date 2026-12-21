"use client";

import { useEffect, useRef } from "react";

// A football that drops in from the top onto the hero headline, rests on
// each section in turn and drops to the next as you scroll, ending on grass at
// the bottom of the page. Visitors can tap it to kick it.
// Ported from yash-pandey-portfolio/index.html.

type Plat = { i: number; l: number; r: number; t: number };
type Blade = { x: number; h: number; s: number; c: number };

const GRAVITY = 2300;
const EMAIL = 4; // platform index of the email box
const GRASS = 5; // platform index of the grass at the bottom

export function Football() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const cx = cv?.getContext("2d");
    const hl = document.getElementById("hl");
    if (!cv || !cx || !hl) return;

    const fontFamily = getComputedStyle(document.body).fontFamily;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // below tablet width (Tailwind's md breakpoint, 768px) the ball skips the
    // sections and just rests on the grass at the bottom of the page
    const phone = matchMedia("(max-width: 767.98px)");
    let W = innerWidth;
    let H = innerHeight;
    let docH = 0;

    const words = [...hl.querySelectorAll<HTMLElement>(".w")];
    const instruct =
      words.find((w) => w.textContent === "instruct") ?? words[0];
    if (!instruct) return;

    // landing spots, in page order: "instruct" in the hero, then the
    // marked word in each section, then the email box, then the grass
    const perchEls: (Element | null)[] = [
      instruct,
      document.querySelector('[data-perch="about"]'),
      document.querySelector('[data-perch="work"]'),
      document.querySelector('[data-perch="skills"]'),
      document.querySelector("#contact .mail"),
    ];
    const sections = ["about", "work", "skills", "contact"].map((id) =>
      document.getElementById(id),
    );

    let R = 22;
    let plats: Plat[] = [];
    let blades: Blade[] = [];
    let stage = 0;
    let touched = false;
    let score = 0; // goals scored this visit
    let cheer = 0; // seconds left to show "GOAL!"
    let resetIn = 0; // seconds until the ball is put back after a goal
    let onEmailFor = 0; // seconds the ball has sat on the email box
    const b = { x: 0, y: 0, vx: 0, vy: 0, a: 0, on: -1 };
    const hitTimers = new WeakMap<HTMLElement, number>();

    // where the ball rests on el, in page coordinates: the top of the word's
    // letters, or the top edge of the email box
    function spotOf(el: Element, i: number): Plat | null {
      const r = el.getClientRects()[0];
      if (!r || r.width < 1) return null;
      const box = i === EMAIL;
      return {
        i,
        l: r.left,
        r: r.right,
        t: r.top + scrollY + (box ? 0 : r.height * 0.16),
      };
    }

    function measure() {
      docH = document.documentElement.scrollHeight;
      plats = perchEls
        .map((el, i) => (el ? spotOf(el, i) : null))
        .filter((p): p is Plat => p !== null);
      plats.push({ i: GRASS, l: -1e4, r: 1e4, t: docH - 18 });
      if (b.on > -1) {
        const p = plats.find((p) => p.i === b.on);
        if (p) {
          b.y = p.t - R;
          b.x = Math.min(Math.max(b.x, p.l), p.r);
        }
      }
    }

    let started = false;
    function resize() {
      if (!cv || !cx) return;
      W = innerWidth;
      H = innerHeight;
      const d = Math.min(2, devicePixelRatio || 1);
      cv.width = W * d;
      cv.height = H * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
      R = Math.max(15, Math.min(22, W / 60));
      blades = [];
      for (let x = -4; x < W + 6; x += 4.5) {
        blades.push({
          x: x + Math.random() * 2,
          h: 8 + Math.random() * 16,
          s: Math.random() * 6.28,
          c: Math.random(),
        });
      }
      measure();
      if (!started) {
        started = true;
        if (phone.matches) {
          parkOnGrass();
        } else if (reduce) {
          const p = plats[1] ?? plats[plats.length - 1];
          stage = p.i;
          b.x = (p.l + p.r) / 2;
          b.y = p.t - R;
          b.on = p.i;
        } else {
          const r = instruct.getBoundingClientRect();
          b.x = r.left + r.width * 0.5;
          b.y = -R;
        }
      }
      b.x = Math.min(Math.max(b.x, R), W - R);
    }

    // "instruct" gives a little jolt when the ball lands on it
    function wobble() {
      const w = instruct;
      w.style.setProperty("--dx", "0px");
      w.style.setProperty("--dy", "5px");
      w.style.setProperty(
        "--rt",
        `${((Math.random() - 0.5) * 8).toFixed(1)}deg`,
      );
      w.classList.add("hit");
      clearTimeout(hitTimers.get(w));
      hitTimers.set(
        w,
        window.setTimeout(() => w.classList.remove("hit"), 110),
      );
    }

    // steer the ball so it lands on the next line it is meant to reach
    function aim() {
      const p = plats.find((p) => p.i >= stage && p.t - R > b.y + 2);
      if (!p) return;
      const dy = p.t - R - b.y;
      const t =
        (-b.vy + Math.sqrt(Math.max(0, b.vy * b.vy + 2 * GRAVITY * dy))) /
        GRAVITY;
      const tx = Math.min(Math.max((p.l + p.r) / 2, R), W - R);
      if (t > 0) b.vx = Math.max(-1400, Math.min(1400, (tx - b.x) / t));
    }

    // once a section has mostly scrolled past, the ball drops to the next one
    function parkOnGrass() {
      const g = plats.find((p) => p.i === GRASS);
      if (!g) return;
      stage = GRASS;
      b.on = GRASS;
      b.vx = 0;
      b.vy = 0;
      b.x = W / 2;
      b.y = g.t - R;
    }

    function onPhoneChange() {
      if (phone.matches) parkOnGrass();
    }

    function advance() {
      if (phone.matches) return;
      let s = stage;
      // any scroll down knocks the ball off "instruct" towards the next word
      if (scrollY > 40) s = Math.max(s, 1);
      sections.forEach((el, k) => {
        if (el && el.getBoundingClientRect().bottom < H * 0.45)
          s = Math.max(s, k + 2);
      });
      // reaching the bottom of the page brings the ball to the email box at most;
      // only a kick sends it on down to the grass
      if (scrollY + H >= docH - 6) s = Math.max(s, EMAIL);
      s = Math.min(s, EMAIL);
      if (s > stage) {
        stage = s;
        if (b.on > -1 && b.on < stage) {
          b.on = -1;
          b.vy = -380;
        }
        if (b.on < 0) aim();
      }
    }

    // the goal in the bottom-left corner of the grass, in page coordinates:
    // x0 is the back of the net at the ground, x1 the front post (the mouth),
    // bar the height of the crossbar, ground the grass the ball rolls on
    function goal() {
      const w = Math.round(R * 5);
      const h = R * 4.2;
      const ground = docH - 18;
      const x0 = 16;
      return { x0, x1: x0 + w, back: x0 + w * 0.3, bar: ground - h, ground };
    }

    function step(dt: number) {
      const py = b.y;
      move(dt);
      // after a short rest on the email box the ball hops down to the grass by
      // itself, where it waits to be kicked
      if (b.on === EMAIL && stage === EMAIL) {
        onEmailFor += dt;
        if (onEmailFor > 2.5) {
          stage = GRASS;
          b.on = -1;
          b.vy = -380;
          b.vx = (Math.random() - 0.5) * 120;
        }
      } else {
        onEmailFor = 0;
      }
      if (stage !== GRASS) return;
      const g = goal();
      // keep a rolling ball on screen
      if (b.on === GRASS) {
        if (b.x < R) {
          b.x = R;
          b.vx = Math.abs(b.vx) * 0.6;
        } else if (b.x > W - R) {
          b.x = W - R;
          b.vx = -Math.abs(b.vx) * 0.6;
        }
      }
      // a ball dropping onto the top of the goal bounces off it, out to the right
      if (
        b.vy > 0 &&
        py + R <= g.bar + 1 &&
        b.y + R >= g.bar &&
        b.x > g.x0 &&
        b.x < g.x1 + R * 0.3
      ) {
        b.y = g.bar - R;
        b.vy = -b.vy * 0.5;
        b.vx = Math.abs(b.vx) * 0.6 + 80;
      }
      const inside = b.x < g.x1 && b.y > g.bar + R * 0.3;
      // the back of the net stops it
      if (inside && b.x < g.x0 + R) {
        b.x = g.x0 + R;
        b.vx = Math.abs(b.vx) * 0.25;
      }
      if (resetIn > 0) {
        resetIn -= dt;
        if (resetIn <= 0) {
          // put a fresh ball back in play
          b.on = -1;
          b.x = Math.min(W * 0.55, W - R * 2);
          b.y = g.ground - R - 220;
          b.vx = 0;
          b.vy = 0;
        }
      } else if (inside && b.x + R * 0.4 < g.x1) {
        score++;
        cheer = 1.4;
        resetIn = 1.2;
      }
    }

    function move(dt: number) {
      const py = b.y;
      if (b.on > -1) {
        const p = plats.find((p) => p.i === b.on);
        const leaving = !p || p.i < stage;
        if (!p || (leaving && (b.x < p.l - R * 0.3 || b.x > p.r + R * 0.3))) {
          b.on = -1;
        } else {
          if (!leaving) {
            // roll to a stop on the word: bounce gently back off its ends
            if (b.x < p.l) {
              b.x = p.l;
              b.vx = Math.abs(b.vx) * 0.4;
            } else if (b.x > p.r) {
              b.x = p.r;
              b.vx = -Math.abs(b.vx) * 0.4;
            }
            b.vx *= 0.08 ** dt;
          }
          b.x += b.vx * dt;
          b.a += (b.vx * dt) / R;
          b.y = p.t - R;
          return;
        }
      }
      b.vy = Math.min(b.vy + GRAVITY * dt, 9000);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a += (b.vx * dt) / R;
      if (b.x < R) {
        b.x = R;
        b.vx = Math.abs(b.vx) * 0.7;
      }
      if (b.x > W - R) {
        b.x = W - R;
        b.vx = -Math.abs(b.vx) * 0.7;
      }
      if (b.y < R) {
        b.y = R;
        b.vy = Math.abs(b.vy) * 0.5;
      }
      if (b.vy <= 0) return;
      for (const p of plats) {
        if (p.i < stage) continue;
        if (
          py + R <= p.t + 1 &&
          b.y + R >= p.t &&
          b.x > p.l - R * 0.3 &&
          b.x < p.r + R * 0.3
        ) {
          b.y = p.t - R;
          if (p.i === 0) wobble();
          if (p.i > stage) stage = p.i;
          if (p.i !== GRASS) {
            // bounce a few times, each smaller, nudged back towards the middle
            // of the word so a narrow word still catches it, then come to rest
            if (b.vy > 160) {
              b.vy = -b.vy * 0.38;
              const air = (2 * -b.vy) / GRAVITY;
              const mid = (p.l + p.r) / 2;
              b.vx = b.vx * 0.3 + ((mid - b.x) / air) * 0.6;
            } else {
              b.vy = 0;
              b.vx *= 0.35;
              b.on = p.i;
            }
            return;
          }
          if (b.vy > 220) {
            b.vy = -b.vy * 0.42;
          } else {
            b.vy = 0;
            b.on = p.i;
          }
          return;
        }
      }
    }

    const near = (px: number, py: number) =>
      Math.hypot(px - b.x, py + scrollY - b.y) < R * 1.9;

    function onPointerDown(e: PointerEvent) {
      if ((e.target as Element | null)?.closest("a,button")) return;
      if (near(e.clientX, e.clientY)) {
        e.preventDefault();
        touched = true;
        if (b.on === EMAIL || stage === EMAIL) stage = GRASS;
        if (resetIn > 0) return;
        const grass = stage === GRASS && b.on === GRASS;
        const max = grass ? 650 : 420;
        b.on = -1;
        // on the grass the kick is lower and harder sideways, so it can be
        // aimed along the ground at the goal: hit the ball's right side to send
        // it left
        b.vy = grass
          ? -(600 + Math.random() * 100)
          : -(900 + Math.random() * 140);
        b.vx = Math.max(
          -max,
          Math.min(
            max,
            (b.x - e.clientX) * (grass ? 15 : 9) + (Math.random() - 0.5) * 120,
          ),
        );
      }
    }

    function onPointerMove(e: PointerEvent) {
      const overLink = (e.target as Element | null)?.closest("a,button");
      document.documentElement.style.cursor =
        near(e.clientX, e.clientY) && !overLink ? "pointer" : "";
    }

    function drawBall(c: CanvasRenderingContext2D, x: number, y: number) {
      c.save();
      c.translate(x, y);
      c.rotate(b.a);
      c.beginPath();
      c.arc(0, 0, R, 0, 7);
      c.fillStyle = "#fff";
      c.fill();
      c.save();
      c.clip();
      const pent = (ox: number, oy: number, s: number, rot: number) => {
        c.beginPath();
        for (let i = 0; i < 5; i++) {
          const t = rot + i * 1.2566 - 1.5708;
          c.lineTo(ox + Math.cos(t) * s, oy + Math.sin(t) * s);
        }
        c.closePath();
        c.fill();
      };
      c.fillStyle = "#161616";
      c.strokeStyle = "#161616";
      c.lineWidth = 1.3;
      pent(0, 0, R * 0.36, 0);
      for (let i = 0; i < 5; i++) {
        const t = i * 1.2566 - 1.5708;
        c.beginPath();
        c.moveTo(Math.cos(t) * R * 0.36, Math.sin(t) * R * 0.36);
        c.lineTo(Math.cos(t) * R * 0.72, Math.sin(t) * R * 0.72);
        c.stroke();
        const t2 = t + 0.6283;
        pent(
          Math.cos(t2) * R * 1.02,
          Math.sin(t2) * R * 1.02,
          R * 0.34,
          t2 + 3.1416,
        );
      }
      const g = c.createRadialGradient(
        -R * 0.4,
        -R * 0.45,
        R * 0.1,
        0,
        0,
        R * 1.05,
      );
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(1, "rgba(0,0,0,.22)");
      c.rotate(-b.a);
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      c.restore();
      c.beginPath();
      c.arc(0, 0, R, 0, 7);
      c.strokeStyle = "#161616";
      c.lineWidth = 1.4;
      c.stroke();
      c.restore();
    }

    let last = performance.now();
    let t = 0;
    let raf = 0;
    function frame(now: number) {
      if (!cx) return;
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      t += dt;
      step(dt / 2);
      step(dt / 2);
      cx.clearRect(0, 0, W, H);
      const sy = scrollY;
      const gy = docH - sy;
      const showGoal = gy < H + R * 6;
      const g = goal();
      if (showGoal) drawNet(g, sy);
      if (gy < H + 40) {
        // grass at the very bottom of the page
        const onGrass =
          b.on === GRASS || Math.abs(b.y + R - (docH - 18)) < R * 1.2;
        cx.lineCap = "round";
        cx.lineWidth = 2;
        for (const bl of blades) {
          const dx = bl.x - b.x;
          const nb = onGrass && Math.abs(dx) < R * 2.4;
          const lean =
            (nb ? Math.sign(dx) * (1 - Math.abs(dx) / (R * 2.4)) * 10 : 0) +
            (reduce ? 0 : Math.sin(t * 1.6 + bl.s) * 1.4);
          cx.strokeStyle =
            bl.c < 0.33 ? "#357a48" : bl.c < 0.66 ? "#3f8a55" : "#5aa06a";
          cx.beginPath();
          cx.moveTo(bl.x, gy);
          cx.quadraticCurveTo(bl.x, gy - bl.h * 0.5, bl.x + lean, gy - bl.h);
          cx.stroke();
        }
      }
      const by = b.y - sy;
      if (by > -R * 2 && by < H + R * 2) {
        if (b.on > -1) {
          cx.beginPath();
          cx.ellipse(b.x, by + R + 1, R * 0.9, R * 0.16, 0, 0, 7);
          cx.fillStyle = "rgba(0,0,0,.14)";
          cx.fill();
        }
        drawBall(cx, b.x, by);
      }
      if (showGoal) drawGoalFront(g, sy);
      if (by > -R * 2 && by < H + R * 2) {
        if (!touched && b.on === GRASS) {
          const bob = reduce ? 0 : Math.sin(t * 4) * 3;
          const lx = Math.max(34, Math.min(W - 34, b.x));
          cx.font = `600 13px ${fontFamily}`;
          cx.textAlign = "center";
          cx.fillStyle = "#000";
          cx.fillText("kick me", lx, by - R - 16 + bob);
          cx.beginPath();
          cx.moveTo(b.x - 4, by - R - 9 + bob);
          cx.lineTo(b.x, by - R - 5 + bob);
          cx.lineTo(b.x + 4, by - R - 9 + bob);
          cx.strokeStyle = "#000";
          cx.lineWidth = 1.4;
          cx.stroke();
        }
      }
      if (showGoal && stage === GRASS) drawGoalText(g, sy);
      if (cheer > 0) cheer -= dt;
      raf = requestAnimationFrame(frame);
    }

    type Goal = ReturnType<typeof goal>;

    // the net, drawn behind the ball
    function drawNet(g: Goal, sy: number) {
      if (!cx) return;
      const bar = g.bar - sy;
      const foot = docH - sy;
      cx.save();
      cx.beginPath();
      cx.moveTo(g.x1, bar);
      cx.lineTo(g.back, bar);
      cx.lineTo(g.x0, foot);
      cx.lineTo(g.x1, foot);
      cx.closePath();
      // a soft green glow that pulses to draw the eye
      const pulse = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.6);
      cx.fillStyle = `rgba(90,160,106,${(0.08 + pulse * 0.14).toFixed(3)})`;
      cx.fill();
      cx.clip();
      cx.strokeStyle = "#a9a9a9";
      cx.lineWidth = 1;
      cx.beginPath();
      for (let x = g.x0; x < g.x1; x += 8) {
        cx.moveTo(x, bar);
        cx.lineTo(x, foot);
      }
      for (let y = bar; y < foot; y += 8) {
        cx.moveTo(g.x0, y);
        cx.lineTo(g.x1, y);
      }
      cx.stroke();
      cx.restore();
      // back stay of the frame
      cx.beginPath();
      cx.moveTo(g.back, bar);
      cx.lineTo(g.x0, foot);
      cx.strokeStyle = "#161616";
      cx.lineWidth = 3;
      cx.lineCap = "round";
      cx.stroke();
    }

    // the front post and crossbar, drawn over the ball so it sits in the goal
    function drawGoalFront(g: Goal, sy: number) {
      if (!cx) return;
      const bar = g.bar - sy;
      cx.beginPath();
      cx.moveTo(g.x1, docH - sy);
      cx.lineTo(g.x1, bar);
      cx.lineTo(g.back, bar);
      cx.strokeStyle = "#161616";
      cx.lineWidth = 5;
      cx.lineCap = "round";
      cx.lineJoin = "round";
      cx.stroke();
    }

    // "Try to score" with an arrow down to the goal, the score, and "GOAL!"
    function drawGoalText(g: Goal, sy: number) {
      if (!cx) return;
      const bar = g.bar - sy;
      const bob = reduce ? 0 : Math.sin(t * 3) * 3;
      cx.textAlign = "left";
      cx.textBaseline = "alphabetic";
      if (cheer > 0) {
        cx.font = `700 20px ${fontFamily}`;
        cx.fillStyle = "#0a8a4a";
        cx.fillText("GOAL!", g.x0, bar - 14 + bob);
        return;
      }
      cx.font = `600 13px ${fontFamily}`;
      cx.fillStyle = "#000";
      const label = score > 0 ? `Try to score · ${score}` : "Try to score";
      cx.fillText(label, g.x0, bar - 24 + bob);
      const ax = (g.back + g.x1) / 2;
      cx.beginPath();
      cx.moveTo(ax, bar - 19 + bob);
      cx.lineTo(ax, bar - 7 + bob);
      cx.moveTo(ax - 4, bar - 11 + bob);
      cx.lineTo(ax, bar - 7 + bob);
      cx.lineTo(ax + 4, bar - 11 + bob);
      cx.strokeStyle = "#000";
      cx.lineWidth = 1.6;
      cx.lineCap = "round";
      cx.stroke();
    }

    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    document.fonts?.ready.then(measure);
    addEventListener("resize", resize);
    phone.addEventListener("change", onPhoneChange);
    addEventListener("scroll", advance, { passive: true });
    addEventListener("pointerdown", onPointerDown);
    addEventListener("pointermove", onPointerMove);

    resize();
    advance();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("resize", resize);
      phone.removeEventListener("change", onPhoneChange);
      removeEventListener("scroll", advance);
      removeEventListener("pointerdown", onPointerDown);
      removeEventListener("pointermove", onPointerMove);
      document.documentElement.style.cursor = "";
    };
  }, []);

  return (
    <div aria-hidden="true">
      <canvas id="field" ref={ref} />
    </div>
  );
}
