
import "./hello.css";
import { useEffect, useRef } from "react";

export function HelloRobot() {
  const canvas = useRef(null);
  const robot = useRef(null);

  // three.js is only fetched once the section is close to the screen
  useEffect(() => {
    let gone = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      try {
        const { mountRobot } = await import("./robot.js");
        if (!gone) robot.current = mountRobot(canvas.current, { still });
      } catch {
        canvas.current?.closest(".hello-stage")?.classList.add("is-off"); // no WebGL: keep the greeting only
      }
    }, { rootMargin: "400px" });
    io.observe(canvas.current);
    return () => {
      gone = true;
      io.disconnect();
      robot.current?.dispose();
      robot.current = null;
    };
  }, []);

  return (
    <section id="hello" className="section hello">
      <div className="hello-stage">
        <canvas ref={canvas} role="img" aria-label="A small 3D robot waving hello" onClick={() => robot.current?.wave()} />
        <p className="hello-bubble" lang="km">សួស្តី! <span lang="en">Hello!</span></p>
      </div>
      <div className="hello-text">
        <p className="hud-label">Say hello</p>
        <h2 className="cond">Nice to<br />meet you</h2>
        <p>Thanks for scrolling this far. I'm Rin Layheang, a Data Science student in Phnom Penh, and this little robot is here to greet you.</p>
        <div className="hello-actions">
          <a className="cut-btn" href="#contact">Contact me</a>
          <button type="button" className="hello-wave" onClick={() => robot.current?.wave()}>Wave again</button>
        </div>
      </div>
    </section>
  );
}
