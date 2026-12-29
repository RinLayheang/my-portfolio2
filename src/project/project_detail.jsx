import { useEffect, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { CasePage, CaseHero, CaseSection, Stats, Cards, ExternalBtn, InternalBtn, ArrowUpRight } from "./CaseStudy.jsx";

/* Detail pages for projects that don't have a page of their own.
   Content comes from each project's README and code; the robot car and gas system are
   described from the portfolio card only, as their code isn't public. */
const GH = "https://github.com/RinLayheang/";

const PROJECTS = {
  signvoice: {
    name: "SignVoice",
    eyebrow: "Data science · Computer vision · 2026",
    title: <>SignVoice<br /><em>sign to voice in Khmer</em></>,
    lede: "A prototype that turns Khmer Sign Language into Khmer text and speech, entirely in the browser. You sign to the camera, lower your hands, and hear the word.",
    tags: ["MediaPipe", "JavaScript", "Computer vision"],
    img: "signvoice", alt: "SignVoice poster: sign to voice in Khmer",
    live: "https://signvoice-three.vercel.app/", code: GH + "signvoice",
    stats: [
      { value: "11", label: "Signs in the prototype's fixed list" },
      { value: "158", label: "Recorded examples each new sign is compared with" },
    ],
    poster: { label: "The app", title: "Sign, then listen", sub: "The camera view, the result and the list of signs on one screen.", src: "/img/signvoice-app-2400.webp" },
    sections: [
      {
        label: "How it works", title: "From hands to words", sub: "It is a prototype with very few signers, not checked by Khmer Sign Language experts, and not an interpreter.",
        cards: [
          { icon: "users", title: "Track the signer", desc: "MediaPipe finds the body and both hands in every camera frame." },
          { icon: "chart", title: "Match the motion", desc: "Each sign becomes 40 frames of 57 numbers, compared with recorded examples to find the closest one." },
          { icon: "book", title: "Say it in Khmer", desc: "The matched word appears on screen and is spoken aloud." },
        ],
      },
    ],
    stack: ["JavaScript", "MediaPipe", "Web Workers", "Vercel"],
  },

  solar: {
    name: "Solar",
    eyebrow: "3D web app · Education · 2026",
    title: <>Solar<br /><em>the solar system in Khmer</em></>,
    lede: "An interactive 3D solar system for learning astronomy in Khmer or English. Pick a planet to fly to it, or change the date and watch the planets move. Built with a teammate.",
    tags: ["React", "Three.js", "React Three Fiber"],
    img: "solar", alt: "Solar poster: Saturn and the title Solar",
    live: "https://solar.rinlayheang.me/",
    stats: [
      { value: "9", label: "Bodies to fly to: the Sun and eight planets" },
      { value: "2", label: "Languages: Khmer and English" },
    ],
    poster: { label: "Inside", title: "Fly to a planet", sub: "Facts for each one sit beside the 3D view.", src: "/img/solar-earth-2400.webp" },
    sections: [
      {
        label: "What's inside", title: "Explore space", sub: "Made for space lovers and science classes.",
        cards: [
          { icon: "chart", title: "Real positions", desc: "Planets sit where they are on the chosen date, from 1800 to 2100, based on NASA JPL orbit data." },
          { icon: "cards", title: "Control time", desc: "Pause, go back, or run a day, a month or a year every second." },
          { icon: "book", title: "Khmer narration", desc: "Spoken explanations in Khmer for Mercury, Venus, Earth and Mars." },
        ],
      },
    ],
    stack: ["React", "Vite", "Three.js", "React Three Fiber", "Zustand", "MapLibre"],
  },

  romluek: {
    name: "Romluek",
    eyebrow: "Web app · Productivity · 2026",
    title: <>Romluek<br /><em>beat every <mark>deadline</mark></em></>,
    lede: "A free task and deadline reminder web app: put your work on one board, watch a live countdown on what is due, and switch between English and Khmer.",
    tags: ["HTML", "CSS", "JavaScript", "Supabase"],
    img: "romluek", alt: "Romluek poster: Beat every deadline, with the app on a laptop and a phone",
    live: "https://romluek.vercel.app/", code: GH + "romluek",
    // plays across the top, muted and on a loop, like an ad
    video: { src: "/video/romluek.mp4", poster: "/img/romluek-video.webp", name: "Romluek ad" },
    // the cards around the ad
    stage: {
      mascot: "/img/romluek-mascot.webp",
      task: "Compile user research", due: 3 * 3600 + 41 * 60 + 37,
      views: ["Board", "Table", "Calendar", "Workflow"],
    },
    caption: {
      ticker: ["Beat every deadline", "Live countdown", "Board, table, calendar", "English · ខ្មែរ", "Free, no sign-up"],
      team: ["Rin Layheang", "Man Chansothiriny", "Roun Kimlay"],
    },
    poster: { label: "Poster", title: "The product poster", sub: "The thumbnail for Romluek: the app on a laptop and a phone, with its countdown and mascot.", src: "/img/romluek-2400.webp" },
    showcase: {
      title: <>Never forget<br />what matters</>,
      cta: { label: "Try it:", text: "romluek.vercel.app", href: "https://romluek.vercel.app/" },
      notes: ["Free, with no sign-up", "English and Khmer", "Optional team workspaces", "Tasks stay in your browser"],
      cards: [
        { img: "romluek-dashboard", title: "Home", line: "Your next deadline, up top", bg: "#e4ff8a" },
        { img: "romluek-board", title: "Board", line: "To do all the way to Done", bg: "#c0dcff" },
        { img: "romluek-table", title: "Table", line: "Filter every task", bg: "#ffd4f6" },
        { img: "romluek-calendar", title: "Calendar", line: "Deadlines by day", bg: "#a99cff" },
        { img: "romluek-workflow", title: "Workflow", line: "See what is blocked", bg: "#ffe3a3" },
        { img: "romluek-countdown", title: "Countdown", line: "Down to the second", bg: "#2f5bea", ink: "#fff" },
      ],
    },
    sections: [],
    stack: ["HTML5", "CSS3", "JavaScript", "localStorage", "Supabase", "Vercel"],
  },

  dinogame: {
    name: "Dino Game",
    eyebrow: "Game · Scratch · 2025",
    title: <>Dino Game<br /><em>in Scratch</em></>,
    lede: "A retro-style 2D endless runner built in Scratch, paying homage to the classic dinosaur game: keep the dino alive by jumping over whatever the desert throws at it.",
    tags: ["Scratch", "Arcade", "Game"],
    img: "dino", alt: "The Dino Game title screen",
    related: { label: "The 3D version", to: "/project/dino_run_3d" },
    embed: {
      label: "Play", title: "Play it here", sub: "Press Space or click the game to jump. Avoid the cacti and flying birds to keep your streak going.",
      src: "https://turbowarp.org/1310615112/embed?dark=true&autoplay=true", frameTitle: "Dino Game, playable", ratio: "480 / 360", maxWidth: 800,
    },
    sections: [
      {
        label: "Why I built it", title: "Game basics",
        cards: [
          { icon: "game", title: "Game loop", desc: "The run keeps going frame after frame, and difficulty ramps up the longer you survive." },
          { icon: "target", title: "Collision detection", desc: "Touching a cactus or a flying bird ends the run." },
          { icon: "cards", title: "Sprite animation", desc: "The dino and the obstacles are animated sprites, in the style of classic arcade games." },
        ],
      },
    ],
    stack: ["Scratch", "TurboWarp"],
  },

  weather_analyzer: {
    name: "Weather Analyzer",
    eyebrow: "Data · Python · 2026",
    title: <>Weather<br /><em>Analyzer</em></>,
    lede: "An object-oriented Python project that explores historical weather data from Kaggle to find patterns, seasonal trends and anomalies, from data cleaning through to visualisation.",
    tags: ["Python", "Pandas", "Data science", "Kaggle"],
    img: "weather_analyzer", alt: "Weather Analyzer charts",
    live: "https://www.kaggle.com/code/layheangrin/weather-analyzer", liveLabel: "Notebook on Kaggle",
    code: GH + "weather-analysis",
    sections: [
      {
        label: "The analysis", title: "End-to-end EDA", sub: "Exploratory data analysis in a Jupyter notebook, from raw data to charts.",
        cards: [
          { icon: "paper", title: "Data cleaning", desc: "Handling missing values and formatting the time-series data." },
          { icon: "chart", title: "Visualisation", desc: "Line charts, heatmaps and distribution plots of the weather trends." },
          { icon: "target", title: "Statistics", desc: "Moving averages and variance to understand how the weather shifts." },
        ],
      },
    ],
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter", "Kaggle"],
  },

  be_badminton_ui: {
    name: "Be Badminton UI/UX",
    eyebrow: "Design · Figma · 2026",
    title: <>Be Badminton<br /><em>UI/UX design</em></>,
    lede: "A high-fidelity design for the Be Badminton e-commerce platform: a sleek, easy interface that puts premium badminton gear first, with a dark look and vibrant accents for players.",
    tags: ["Figma", "UI/UX", "E-commerce"],
    img: "be_ui", alt: "Be Badminton interface screens",
    related: { label: "The website", to: "/project/be_badminton" },
    embed: {
      label: "Prototype", title: "The Figma file", sub: "Pan and zoom around the design, straight from Figma.",
      src: "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fdesign%2FBkRDK2oXY0kqL5FOwY1UdI%2Fbadminton%3Fnode-id%3D0-1%26t%3Dp2Nt9H8rPuVkj5Nc-1",
      frameTitle: "Be Badminton Figma prototype", ratio: "16 / 10",
    },
    sections: [
      {
        label: "The design", title: "What it covers",
        cards: [
          { icon: "cards", title: "Design system", desc: "Typography, colour palettes and a component library." },
          { icon: "cart", title: "User journey", desc: "A streamlined path from finding a product to checkout." },
          { icon: "signal", title: "Mobile first", desc: "Designed for phones first, so it works across every device." },
        ],
      },
    ],
    stack: ["Figma"],
  },

  dino_run_3d: {
    name: "Dino Run 3D",
    eyebrow: "Game · Three.js · 2026",
    title: <>Dino Run<br /><em>in 3D</em></>,
    lede: "A 3D take on the Chrome offline dinosaur game. The dino runs on the spot while the desert scrolls past; cacti and pterodactyls appear out of the fog, the speed keeps climbing, and day turns to night the longer you last.",
    tags: ["Three.js", "Vite", "Web Audio", "Game"],
    img: "dino3d", alt: "Dino Run 3D in the desert",
    live: "https://dino3d.rinlayheang.me/", code: GH + "dino-run-3d",
    stats: [
      { value: "0", label: "Art or audio files shipped: models are built from boxes, sounds are synthesised" },
      { value: "3", label: "Pterodactyl heights: jump the low, duck the middle, run under the high" },
      { value: "700", label: "Points between each day and night swap" },
    ],
    sections: [
      {
        label: "Play", title: "How to play", sub: "Keyboard or touch. Your best score and sound setting are kept in the browser.",
        cards: [
          { icon: "game", title: "Jump", desc: "Space, ↑ or W. On touch, tap or press JUMP. Cacti come small, large and in clusters." },
          { icon: "down", title: "Duck", desc: "↓ or S, which also drops you faster in the air. On touch, swipe down or hold DUCK." },
          { icon: "pause", title: "Pause", desc: "P or Esc. The score climbs about 10 points a second, with a bleep and a blink every 100." },
          { icon: "sound", title: "Mute", desc: "M, or the sound button on touch screens." },
        ],
        cols: 2,
      },
      {
        label: "Under the hood", title: "How it works",
        cards: [
          { icon: "code", title: "A treadmill world", desc: "The dino holds at z = 0; the ground, scenery and obstacles move toward the camera and are recycled once they pass." },
          { icon: "target", title: "Fair spawning", desc: "Obstacles spawn beyond the fog, with gaps widening as the speed rises, so there is always time to react." },
          { icon: "sound", title: "No asset files", desc: "The dino, cacti and birds are built from boxes at runtime, and every sound comes from the Web Audio API." },
          { icon: "chart", title: "3/4 camera", desc: "The camera sits in a three-quarter side view, so what's coming never hides behind the dino." },
        ],
        cols: 2,
      },
    ],
    stack: ["JavaScript", "Three.js", "Vite", "Web Audio API"],
  },

  konmus: {
    name: "KonMus",
    eyebrow: "Web app · Ed-tech · 2026",
    title: <>KonMus<br /><em>Data Science in Khmer</em></>,
    lede: "A web app for studying Data Science in Khmer: lessons, runnable Python code, a guide to models and technologies, QCM exercises, flashcards and games.",
    tags: ["React", "Express", "PostgreSQL", "Pyodide"],
    img: "konmus", alt: "The KonMus home page",
    live: "https://kon-mus.vercel.app/", code: GH + "KonMus",
    stats: [
      { value: "7", label: "Python libraries running in the browser, including Pandas and scikit-learn" },
      { value: "0", label: "Installs needed to run the code: Python runs in the page" },
    ],
    sections: [
      {
        label: "What's inside", title: "Learn by doing", sub: "Every lesson can end in a QCM, and progress is saved to your account.",
        cards: [
          { icon: "book", title: "Lessons", desc: "Tracks for foundations, SQL, math, statistics, machine learning, deep learning, computer vision, NLP and LLMs." },
          { icon: "code", title: "Runnable code", desc: "Python runs in the browser through Pyodide, and SQL examples run against a sample database." },
          { icon: "chart", title: "Models guide", desc: "Each model explained in Khmer with how it works, pros, cons, when to use it and runnable code." },
          { icon: "quiz", title: "QCM exercises", desc: "Multiple-choice quizzes linked to lessons, with options shuffled on every attempt." },
          { icon: "cards", title: "Flashcards & games", desc: "Decks of terms plus true/false, guess-the-output, sorting, ordering and matching games." },
          { icon: "users", title: "Accounts & admin", desc: "Completed lessons, best scores and known cards are saved; an admin area manages users and content." },
        ],
      },
    ],
    stack: ["React", "Vite", "React Router", "highlight.js", "Pyodide", "Node.js", "Express", "PostgreSQL"],
  },

  passkru_arcade: {
    name: "PassKru Arcade",
    eyebrow: "Web app · Games · 2026",
    title: <>PassKru<br /><em>Arcade</em></>,
    lede: "A set of quick learning games in Khmer, built for the PassKru booth: players pick a game, answer questions and play against the clock or an AI.",
    tags: ["React", "TypeScript", "Tailwind", "Game"],
    img: "passkru_arcade", alt: "The PassKru Arcade game menu",
    live: "https://passkru.game.rinlayheang.me/",
    stats: [
      { value: "4", label: "Games in the arcade" },
      { value: "4", label: "Flashcard decks: coding, general culture, Data Science and CCNA" },
      { value: "3", label: "Difficulty levels: easy, medium and hard" },
    ],
    sections: [
      {
        label: "The games", title: "Pick a game", sub: "A daily player count is kept on the booth's device, so the team can see how busy the day was.",
        cards: [
          { icon: "cards", title: "Flashcards", desc: "Coding, general culture, Data Science and CCNA, in three levels: easy, medium and hard." },
          { icon: "robot", title: "Code Maze", desc: "Write a short program of commands to steer a robot through the maze. No time limit." },
          { icon: "target", title: "Nim", desc: "A take-away strategy game played against the computer. No time limit." },
          { icon: "quiz", title: "Knowledge Match", desc: "Match each term to its meaning in two minutes." },
        ],
        cols: 2,
      },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Lucide", "Vercel"],
  },

  be_badminton: {
    name: "Be Badminton website",
    eyebrow: "Web · E-commerce · 2026",
    title: <>Be Badminton<br /><em>online shop</em></>,
    lede: "An e-commerce site for Be Badminton, the gear shop I run: product pages by category, a cart, and one sign-in that sends customers to the store and admins to their dashboard.",
    tags: ["HTML", "CSS", "JavaScript", "E-commerce"],
    img: "be_badminton", alt: "The Be Badminton website on a laptop",
    code: GH + "Bebadminton",
    related: { label: "The UI/UX design", to: "/project/be_badminton_ui" },
    stats: [
      { value: "7", label: "Shop categories: rackets, shoes, shuttlecocks, bags, accessories, men and women" },
      { value: "2", label: "Roles, customer and admin, from one sign-in" },
      { value: "3", label: "Admin areas: inventory, order status and user roles" },
    ],
    sections: [
      {
        label: "Features", title: "Store and dashboard",
        cards: [
          { icon: "cart", title: "Storefront", desc: "Category pages, product detail pages and a cart for badminton gear." },
          { icon: "lock", title: "One sign-in", desc: "A single user icon replaces separate login and sign-up buttons; each role is redirected to the right place." },
          { icon: "chart", title: "Admin dashboard", desc: "A sidebar for inventory, order status and user roles, with stats cards, data tables and an add-product form." },
          { icon: "users", title: "Role-based access", desc: "Admin pages are closed to customers, and the header updates to match whoever is signed in." },
        ],
        cols: 2,
      },
    ],
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
  },

  robot_car: {
    name: "4WD robot car",
    eyebrow: "Hardware · Arduino · 2026",
    title: <>4WD<br /><em>robot car</em></>,
    lede: "A four-wheel-drive robot built on an Arduino UNO and programmed in C++. It follows a line, detects obstacles, and can be driven by Bluetooth or a joystick.",
    tags: ["Arduino", "C++", "Robotics"],
    img: "robot", alt: "The 4WD robot car",
    stats: [
      { value: "4", label: "Driven wheels" },
      { value: "3", label: "Modes: line following, Bluetooth and joystick" },
    ],
    sections: [
      {
        label: "Features", title: "What it does",
        cards: [
          { icon: "signal", title: "Line following", desc: "Follows a line on the floor on its own." },
          { icon: "target", title: "Obstacle detection", desc: "Detects obstacles in its path." },
          { icon: "robot", title: "Bluetooth control", desc: "Driven from a phone over Bluetooth." },
          { icon: "game", title: "Joystick control", desc: "Driven with a joystick." },
        ],
        cols: 2,
      },
    ],
    stack: ["Arduino UNO", "C++"],
  },

  gas_management: {
    name: "Gas Management System",
    eyebrow: "Terminal app · C · 2025",
    title: <>Gas station<br /><em>management</em></>,
    lede: "A terminal-based admin tool written in C for a first-year project, with role-based menus for running a gas station.",
    tags: ["C", "Terminal", "First year"],
    img: "gas", alt: "The Gas Management System in a terminal",
    sections: [
      {
        label: "Features", title: "What it does",
        cards: [
          { icon: "terminal", title: "Terminal interface", desc: "Runs entirely in the terminal, driven by numbered menus." },
          { icon: "users", title: "Role-based menus", desc: "Each role sees the menu for its own tasks in running the station." },
          { icon: "code", title: "Written in C", desc: "Built from scratch in C as a first-year university project." },
        ],
      },
    ],
    stack: ["C"],
  },
};

// feature cards fanned like a poster collection; each opens its screenshot full size
function Showcase({ name, data }) {
  return (
    <section className="case-sec show">
      <h2 className="cond show-title">{data.title}</h2>
      <div className="show-cta">
        <span>{data.cta.label}</span>
        <a href={data.cta.href} target="_blank" rel="noopener noreferrer">{data.cta.text}</a>
      </div>
      <ul className="show-notes">
        {data.notes.map((n) => <li key={n}><ArrowUpRight />{n}</li>)}
      </ul>
      <ul className="show-fan">
        {data.cards.map((c, i) => (
          <li key={c.title} style={{ "--o": i - (data.cards.length - 1) / 2, "--bg": c.bg, "--fg": c.ink || "#17161b" }}>
            <a href={`/img/${c.img}-1200.webp`} target="_blank" rel="noopener noreferrer">
              <strong className="cond">{c.title}</strong>
              <span>{c.line}</span>
              <img src={`/img/${c.img}-640.webp`} srcSet={`/img/${c.img}-640.webp 640w, /img/${c.img}-1200.webp 1200w`} sizes="400px" width="640" height="400" alt={`${name} ${c.title.toLowerCase()} screen`} loading="lazy" decoding="async" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// a countdown that really ticks, starting over when it runs out
function Countdown({ task, due }) {
  const [left, setLeft] = useState(due);
  useEffect(() => {
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : due)), 1000);
    return () => clearInterval(t);
  }, [due]);
  const parts = [["hours", left / 3600], ["min", (left % 3600) / 60], ["sec", left % 60]];
  return (
    <div className="ad-card ad-count">
      <small>{task} · due in</small>
      <div>
        {parts.map(([unit, n]) => <b key={unit} className="cond">{String(Math.floor(n)).padStart(2, "0")}<i>{unit}</i></b>)}
      </div>
    </div>
  );
}

// the ad across the top of the page, with sound, framed by product cards
function AdStage({ video, stage, live }) {
  const ref = useRef(null);
  const [sound, setSound] = useState(false);
  // controls only, and no autoplay, for visitors who ask for less motion
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const v = ref.current;
    if (calm) return;
    // browsers may refuse to autoplay with sound; then play muted and offer the button
    const start = () => v.play().catch((err) => {
      if (err.name !== "NotAllowedError") return; // e.g. scrolled away before it started
      v.muted = true;
      v.play().catch(() => {});
    });
    // plays only while on screen, so the sound doesn't follow the visitor down the page
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : v.pause()), { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [calm]);

  // the button shows what the video is really doing
  const sync = (e) => setSound(!e.currentTarget.muted);
  const toggle = () => {
    const v = ref.current;
    v.muted = !v.muted;
    v.play().catch(() => {});
  };

  return (
    <section className="ad-stage">
      <div className="ad-side is-left">
        <div className="ad-card ad-free"><strong className="cond">Free</strong><span>No sign-up. Open it and add a task.</span></div>
        <Countdown task={stage.task} due={stage.due} />
        <img className="ad-mascot" src={stage.mascot} width="420" height="336" alt="" />
      </div>

      <div className="case-frame ad-screen">
        <video ref={ref} className="case-video" src={video.src} poster={video.poster} aria-label={video.name} controls={calm} loop playsInline preload="auto" onPlay={sync} onVolumeChange={sync} />
      </div>

      <div className="ad-side is-right">
        <div className="ad-card ad-done"><b>✓</b>Done on time</div>
        <ul className="ad-card ad-views">
          {stage.views.map((v) => <li key={v}>{v}</li>)}
        </ul>
        {!calm && (
          <button type="button" className="ad-card ad-sound" onClick={toggle} aria-pressed={sound}>
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={sound ? "M4 10v4h4l5 4V6L8 10H4Zm12-1a4 4 0 0 1 0 6m2.5-9a8 8 0 0 1 0 12" : "M4 10v4h4l5 4V6L8 10H4Zm12 0 5 4m0-4-5 4"} /></svg>
            {sound ? "Sound on" : "Tap for sound"}
          </button>
        )}
        <a className="ad-card ad-go" href={live} target="_blank" rel="noopener noreferrer">Start free <ArrowUpRight /></a>
      </div>
    </section>
  );
}

// what sits under the ad: a tilted ticker, then the name and the story side by side
function AdCaption({ p, actions }) {
  const words = p.caption.ticker;
  return (
    <>
      <div className="ad-ticker" aria-hidden="true">
        <div>
          {[0, 1].map((copy) => words.map((w) => <span key={copy + w} className="cond">{w}<b>✦</b></span>))}
        </div>
      </div>
      <section className="ad-caption">
        <div className="case-in">
          <h1 className="cond" style={{ "--i": 0 }}>{p.title}</h1>
        </div>
        <div className="case-in">
          <p className="hud-label case-eyebrow" style={{ "--i": 1 }}>{p.eyebrow}</p>
          <p className="case-lede" style={{ "--i": 2 }}>{p.lede}</p>
          <ul className="ad-team" style={{ "--i": 3 }} aria-label="Built by">
            {p.caption.team.map((n) => (
              <li key={n}><b aria-hidden="true">{n.split(" ").map((part) => part[0]).join("")}</b>{n}</li>
            ))}
          </ul>
          <div className="case-actions" style={{ "--i": 4 }}>{actions}</div>
        </div>
      </section>
    </>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = PROJECTS[slug];
  if (!p) return <Navigate to="/#projects" replace />;

  const links = (
    <>
      {p.live && <ExternalBtn href={p.live} solid>{p.liveLabel || "Live site"}</ExternalBtn>}
      {/* the source only when there is nothing live to show */}
      {p.code && !p.live && <ExternalBtn href={p.code} solid>Source code</ExternalBtn>}
      {p.related && <InternalBtn to={p.related.to} solid={!p.live && !p.code}>{p.related.label}</InternalBtn>}
    </>
  );

  return (
    <CasePage
      key={slug}
      title={p.name}
      accent="#0a7a8c"
      crumb={`Project · ${p.name}`}
      end={{
        title: <>More<br />projects.</>,
        sub: p.live || p.code ? "Try it yourself, read the code, or head back for the rest of my work." : "Head back to the portfolio for the rest of my work.",
        actions: (
          <>
            {p.live && <ExternalBtn href={p.live} solid>{p.liveLabel || "Live site"}</ExternalBtn>}
            {/* a full load, so the browser jumps to the section */}
            <a href="/#projects" className={`cut-btn${p.live ? "" : " is-solid"}`}>All projects <ArrowUpRight /></a>
          </>
        ),
      }}
    >
      {p.video ? (
        <>
          <AdStage video={p.video} stage={p.stage} live={p.live} />
          <AdCaption p={p} actions={links} />
        </>
      ) : (
      <CaseHero
        eyebrow={p.eyebrow}
        title={p.title}
        lede={p.lede}
        tags={p.tags}
        actions={p.live || p.code || p.related ? links : null}
        media={
          <figure className="case-media">
            <div className="case-frame">
              <img
                src={`/img/${p.img}-1200.webp`}
                srcSet={`/img/${p.img}-640.webp 640w, /img/${p.img}-1200.webp 1200w`}
                sizes="(max-width: 960px) 92vw, 45vw"
                width="1200" height="630" alt={p.alt} fetchPriority="high"
              />
            </div>
          </figure>
        }
      />
      )}

      {p.stats && <Stats items={p.stats} />}

      {p.poster && (
        <CaseSection label={p.poster.label} title={p.poster.title} sub={p.poster.sub}>
          <a href={p.poster.src} target="_blank" rel="noopener noreferrer" className="case-frame case-banner">
            <img src={p.poster.src} width="2400" height="1260" alt={p.alt} loading="lazy" decoding="async" />
          </a>
        </CaseSection>
      )}

      {p.showcase && <Showcase name={p.name} data={p.showcase} />}

      {p.embed && (
        <CaseSection label={p.embed.label} title={p.embed.title} sub={p.embed.sub}>
          <div className="case-frame case-embed" style={{ aspectRatio: p.embed.ratio, maxWidth: p.embed.maxWidth }}>
            <iframe src={p.embed.src} title={p.embed.frameTitle} loading="lazy" allowFullScreen allow="fullscreen" />
          </div>
        </CaseSection>
      )}

      {p.sections.map((s) => (
        <CaseSection key={s.title} label={s.label} title={s.title} sub={s.sub}>
          <Cards items={s.cards} cols={s.cols} />
        </CaseSection>
      ))}

      <CaseSection label="Stack" title="Built with">
        <ul className="case-stack">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
      </CaseSection>
    </CasePage>
  );
}
