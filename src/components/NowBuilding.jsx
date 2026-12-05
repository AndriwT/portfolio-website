import { useEffect, useState } from "react";
import "./NowBuilding.css";

const walk = [0, 1, 2, 3].map((i) => `/lyrenal/sprites/player-walk/${i}.png`);
const fire = [0, 1, 2, 3, 4, 5, 6].map((i) => `/lyrenal/sprites/campfire/${i}.png`);

const Flipbook = ({ frames, fps, size, className }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % frames.length), 1000 / fps);
    return () => clearInterval(id);
  }, [frames, fps]);
  return <img className={className} src={frames[i]} width={size} height={size} alt="" />;
};

const NowBuilding = () => (
  <article className="now" aria-labelledby="now-title">
    <div className="now-bar">
      <span className="now-dot" aria-hidden="true" />
      <span>In development</span>
      <span className="now-sep" aria-hidden="true">·</span>
      <span>Current project</span>
      <span className="now-updated">Updated Dec 5, 2026</span>
    </div>

    <div className="now-grid">
      <div className="now-copy">
        <p className="now-meta">Game · Unity 6 · C# · 2026</p>
        <h3 id="now-title">Lyrenal</h3>
        <p className="now-summary">
          A top-down pixel-art RPG I'm building solo. The world restarted and its
          people got lost: find them, recruit them, and grow villages with them,
          while wolves, skeletons and one rude necromancer get in the way.
        </p>
        <ul className="now-facts">
          <li><strong>Latest:</strong> Huntmaster's Barrow, an eight-chamber dungeon of traps and puzzles</li>
          <li><strong>Systems:</strong> crafting, professions, branching dialogue, a 10-minute day/night cycle</li>
        </ul>
        <div className="now-actions">
          <a className="now-btn" href="/lyrenal">
            Explore Lyrenal <span aria-hidden="true">→</span>
          </a>
          <a className="now-btn ghost" href="/lyrenal#log">
            Read the devlog
          </a>
        </div>
      </div>

      <a className="now-media" href="/lyrenal" aria-label="Explore Lyrenal">
        <img
          className="now-shot"
          src="/lyrenal/shots/barrow-hall.jpg"
          alt="The Hall of the Hunt in Huntmaster's Barrow, with four creature plates on the floor"
        />
        <span className="now-scene" aria-hidden="true">
          <Flipbook frames={walk} fps={7} size={152} className="now-player" />
          <Flipbook frames={fire} fps={9} size={96} className="now-fire" />
        </span>
      </a>
    </div>
  </article>
);

export default NowBuilding;
