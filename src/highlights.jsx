// The TikTok tech videos section on the home page.
import { useEffect, useRef, useState } from "react";
import "./highlights.css";

const PROFILE = "https://www.tiktok.com/@heangbeksloy";
const VIDEOS = [
  { id: "7713950467256012053", title: "Chatbot vs AI Agent" },
  { id: "7700644458106244373", title: "Why microservices?" },
  { id: "7699870299856129301", title: "Making AI tools work together" },
  { id: "7714995890288823573", title: "AI tokens you use a day" },
  { id: "7700188438150024469", title: "Setting up the A2A protocol" },
];
const cover = (v) => `/img/tiktok-${v.id}.webp`;
// the video at any step of the endless row
const at = (k) => VIDEOS[((k % VIDEOS.length) + VIDEOS.length) % VIDEOS.length];
const STEP_MS = 8000; // how long each video plays before the row moves on

// TikTok's bottom bar, drawn over the player
const NAV = [
  ["Home", "M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"],
  ["Friends", "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-7 9c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 0 1 0 6.500M18 14.500c2.500.7 4 2.500 4 5.500"],
  null, // the create button
  ["Inbox", "M4 4h16v13h-5l-3 3-3-3H4ZM8 10.500h8"],
  ["Profile", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9c0-4.500 3.500-6.500 8-6.500s8 2 8 6.500"],
];

// the side buttons, drawn without counts
const RAIL = [
  "M12 21C5 16 2 12.500 2 8.500 2 5.500 4.300 3.500 7 3.500c2 0 3.800 1.100 5 3 1.200-1.900 3-3 5-3 2.700 0 5 2 5 5 0 4-3 7.500-10 12.500Z",
  "M12 3C6.500 3 2 6.600 2 11c0 2.600 1.500 4.800 3.900 6.300L5 21.500l5-2.700c.7.1 1.300.2 2 .2 5.500 0 10-3.600 10-8s-4.500-8-10-8Z",
  "M13 4l9 7.500-9 7.500v-4.500C7 14.500 4 16.500 2 20c0-6.500 4-10.500 11-11Z",
];

const TikTokChrome = ({ title, sound, onSound }) => (
  <div className="tt">
    <p className="tt-tabs" aria-hidden="true"><span>Following</span><span>For You</span></p>
    <div className="tt-rail">
      <img src="/img/tiktok-avatar.webp" width="96" height="96" alt="" />
      {RAIL.map((d) => <svg key={d} viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>)}
      {onSound && (
        <button type="button" onClick={onSound} aria-pressed={sound} aria-label={sound ? "Turn sound off" : "Turn sound on"}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path className="line" d={sound ? "M4 10v4h4l5 4V6L8 10H4Zm12-1a4 4 0 0 1 0 6m2.500-9a8 8 0 0 1 0 12" : "M4 10v4h4l5 4V6L8 10H4Zm12 0 5 4m0-4-5 4"} /></svg>
        </button>
      )}
    </div>
    <p className="tt-caption"><strong>@heangbeksloy</strong>{title}</p>
    <ul className="tt-bar" aria-hidden="true">
      {NAV.map((item) => item
        ? <li key={item[0]}><svg viewBox="0 0 24 24"><path d={item[1]} /></svg>{item[0]}</li>
        : <li key="add"><b>+</b></li>)}
    </ul>
  </div>
);

export function TechVideos() {
  const [pos, setPos] = useState(2);
  const [settled, setSettled] = useState(2);
  const [seen, setSeen] = useState(false);
  const [sound, setSound] = useState(false);
  const [live, setLive] = useState(null); // the step whose video has started playing
  const phone = useRef(null);
  const player = useRef(null);
  const swipe = useRef(null); // where a finger or mouse went down
  const swiped = useRef(false); // so that the end of a drag is not also a click on a card
  const video = at(pos);
  const playing = seen && settled === pos;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(phone.current);
    return () => io.disconnect();
  }, []);

  // the player is loaded once the slide has finished
  useEffect(() => {
    const t = setTimeout(() => setSettled(pos), 850);
    return () => clearTimeout(t);
  }, [pos]);

  // the row always moves on by itself; choosing a video restarts the count
  useEffect(() => {
    if (!seen) return;
    // time counts from when the video starts; a player that never reports still moves on
    const t = setTimeout(() => setPos((p) => p + 1), live === pos ? STEP_MS : STEP_MS + 5000);
    return () => clearTimeout(t);
  }, [pos, live, seen]);

  const step = (n) => setPos((p) => p + n);
  const onSwipeEnd = (e) => {
    const dx = swipe.current === null ? 0 : e.clientX - swipe.current;
    swipe.current = null;
    swiped.current = Math.abs(dx) > 40;
    if (swiped.current) step(dx < 0 ? 1 : -1);
  };

  // TikTok's player takes orders by message
  const tell = (type) => player.current?.contentWindow?.postMessage({ type, "x-tiktok-player": true }, "https://www.tiktok.com");
  const toggleSound = () => {
    tell(sound ? "mute" : "unMute");
    setSound(!sound);
  };
  // once a player is ready, start it, with sound only if the visitor asked for it
  useEffect(() => {
    const onMessage = (e) => {
      const frame = player.current?.contentWindow;
      if (!frame || e.source !== frame) return;
      if (e.data?.type === "onStateChange" && e.data.value === 1) setLive(pos);
      if (e.data?.type !== "onPlayerReady") return;
      for (const type of [sound ? "unMute" : "mute", "play"]) frame.postMessage({ type, "x-tiktok-player": true }, "https://www.tiktok.com");
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [sound, pos]);

  return (
    <section id="videos" className="tv">
      <h2 className="cond tv-title">Tech videos, in Khmer</h2>
      <p className="tv-sub">I explain AI, software and data topics in short videos on TikTok.</p>
      <a className="tv-follow" href={PROFILE} target="_blank" rel="noopener noreferrer">Follow @heangbeksloy</a>

      <div className="tv-stage"
        onPointerDown={(e) => { swipe.current = e.clientX; swiped.current = false; }}
        onClickCapture={(e) => { if (swiped.current && e.detail) e.stopPropagation(); }} onPointerUp={onSwipeEnd} onPointerCancel={() => { swipe.current = null; }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}>
        {[[-1, "Previous video", "M15 5l-7 7 7 7"], [1, "Next video", "M9 5l7 7-7 7"]].map(([n, label, d]) => (
          <button type="button" key={n} className="tv-arrow" data-side={n} aria-label={label} onClick={() => step(n)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
          </button>
        ))}
        {[-3, -2, -1, 0, 1, 2, 3].map((o) => {
          const v = at(pos + o);
          const shown = Math.abs(o) === 1 || Math.abs(o) === 2;
          return (
            <button type="button" key={pos + o} className="tv-card" style={{ "--o": o }} data-far={Math.abs(o) === 3}
              onClick={() => setPos(pos + o)} tabIndex={shown ? 0 : -1} aria-hidden={!shown}>
              <img src={cover(v)} width="400" height="711" alt="" decoding="async" />
              <span>{v.title}</span>
            </button>
          );
        })}

        <div className="tv-phone" ref={phone}>
          <div className="tv-screen">
            {[-1, 0, 1].map((o) => (
              <img key={pos + o} className="tv-slide" style={{ "--o": o }} src={cover(at(pos + o))} width="400" height="711" alt="" decoding="async" />
            ))}
            {playing && (
              <iframe key={video.id} ref={player} className={live === pos ? "is-live" : ""} title={video.title} tabIndex={-1} allow="autoplay; encrypted-media; fullscreen"
                src={`https://www.tiktok.com/player/v1/${video.id}?autoplay=1&loop=1&rel=0&music_info=0&description=0&controls=0&progress_bar=0&play_button=0&volume_control=0&fullscreen_button=0&timestamp=0&closed_caption=0&native_context_menu=0`} />
            )}
            <TikTokChrome title={video.title} sound={sound} onSound={playing ? toggleSound : null} />
          </div>
          <img className="tv-frame" src="/img/iphone-frame.webp" width="344" height="703" alt="" />
        </div>
      </div>

      <p className="tv-now" aria-live="off">
        {video.title} · <a href={`${PROFILE}/video/${video.id}`} target="_blank" rel="noopener noreferrer">Open on TikTok</a>
      </p>
    </section>
  );
}
