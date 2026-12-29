import "./reach.css";

// The closing scene: a robot hand reaching to a human hand.
export function Reach() {
  return (
    <section id="hello" className="reach" aria-labelledby="reach-title">
      <p className="reach-kicker" data-reveal>Learn <i /> Build <i /> Share</p>
      <h2 id="reach-title" data-reveal style={{ "--i": 1 }}>Turn your ideas<br />into <em>reality.</em></h2>
      <p className="reach-sub" data-reveal style={{ "--i": 2 }}>Data science, web apps and AI tools, built by Rin Layheang in Phnom Penh.</p>
      <a className="reach-btn" href="#contact">Let’s talk <span aria-hidden="true">→</span></a>

      <div className="reach-art" data-reveal>
        <svg viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="600" cy="250" rx="580" ry="150" transform="rotate(-9 600 250)" />
          <ellipse cx="600" cy="250" rx="520" ry="190" transform="rotate(7 600 250)" />
          <path d="M600 60V440" />
        </svg>
        {/* one picture drawn twice, each half clipped, so the two hands can move on their own */}
        <img className="reach-robot" src="/img/hands-cut-2000.webp" width="2000" height="1000" loading="lazy" alt="A robot hand and a human hand reaching until their fingertips almost touch" />
        <img className="reach-human" src="/img/hands-cut-2000.webp" width="2000" height="1000" loading="lazy" alt="" />
      </div>

      <p className="reach-side reach-side-a">Innovation<br />Creativity<br />Performance</p>
      <p className="reach-side reach-side-b">Ideas<br />that make<br />an impact</p>
    </section>
  );
}
