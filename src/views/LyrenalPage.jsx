import { useEffect, useMemo, useState } from "react";
import "./lyrenal/lyrenal.css";
import {
  bigShelf,
  cast,
  chambers,
  dayNight,
  devlog,
  forgeLevels,
  frames,
  gallery,
  loop,
  plateOrder,
  plates,
  shelf,
  shot,
  sprite,
  stats,
} from "./lyrenal/lyrenalData";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A flipbook of PNG frames, scaled up with crisp pixels. */
const Sprite = ({ src, size, scale = 3, fps = 8, loop = true, alt = "", className = "" }) => {
  const list = useMemo(() => (Array.isArray(src) ? src : [src]), [src]);
  const [i, setI] = useState(0);

  useEffect(() => {
    setI(0);
    if (list.length < 2 || reducedMotion()) return undefined;
    list.forEach((f) => {
      const img = new Image();
      img.src = f;
    });
    const id = setInterval(() => {
      setI((n) => {
        if (n + 1 < list.length) return n + 1;
        return loop ? 0 : n;
      });
    }, 1000 / fps);
    return () => clearInterval(id);
  }, [list, fps, loop]);

  return (
    <img
      className={`px ${className}`}
      src={list[i]}
      width={size * scale}
      height={size * scale}
      alt={alt}
      draggable="false"
    />
  );
};

const SectionHead = ({ kicker, title, children }) => (
  <header className="lyr-head">
    <p className="lyr-kicker">{kicker}</p>
    <h2>{title}</h2>
    {children && <p className="lyr-lede">{children}</p>}
  </header>
);

const CastCard = ({ who }) => {
  const names = Object.keys(who.anims);
  const [anim, setAnim] = useState(names[0]);
  const once = anim === "dissolve" || anim === "rise";
  return (
    <article className={`cast-card ${who.boss ? "is-boss" : ""}`}>
      <div className="cast-stage">
        <Sprite
          key={anim}
          src={who.anims[anim]}
          size={who.size}
          scale={who.size > 80 ? 3 : 4}
          fps={once ? 7 : 8}
          loop={!once}
          alt={`${who.name}, ${anim} animation`}
        />
      </div>
      <div className="cast-body">
        <p className="cast-role">{who.role}</p>
        <h3>{who.name}</h3>
        <p>{who.blurb}</p>
        {names.length > 1 && (
          <div className="chip-row" role="group" aria-label={`${who.name} animations`}>
            {names.map((n) => (
              <button
                key={n}
                type="button"
                className={`chip ${n === anim ? "is-on" : ""}`}
                aria-pressed={n === anim}
                onClick={() => setAnim(n)}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const PlatePuzzle = () => {
  const [pressed, setPressed] = useState([]);
  const [state, setState] = useState("idle"); // idle | wrong | solved

  const press = (id) => {
    if (state === "solved" || pressed.includes(id)) return;
    const next = [...pressed, id];
    if (plateOrder[next.length - 1] !== id) {
      setPressed(next);
      setState("wrong");
      setTimeout(() => {
        setPressed([]);
        setState("idle");
      }, 700);
      return;
    }
    setPressed(next);
    if (next.length === plateOrder.length) setState("solved");
  };

  return (
    <div className={`puzzle is-${state}`}>
      <blockquote className="verse">
        <span className="verse-title">The Huntmaster's Verse</span>
        First the stag goes down to drink.
        <br />
        Then the eagle marks him from the sky.
        <br />
        Then the bow is drawn and the arrow sings.
        <br />
        Last the blade, and the hunt is done.
      </blockquote>
      <div className="plates">
        {plates.map((p) => {
          const down = pressed.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              className="plate"
              onClick={() => press(p.id)}
              aria-label={`${p.label} plate${down ? ", pressed" : ""}`}
            >
              <img
                className="px"
                src={sprite(`dungeon_pressure_plate_${p.id}${down ? "_pressed" : ""}`)}
                width="96"
                height="96"
                alt=""
              />
              <span>{p.label}</span>
            </button>
          );
        })}
      </div>
      <p className="puzzle-status" aria-live="polite">
        {state === "solved" && "Click. Somewhere north, a gate grinds open."}
        {state === "wrong" && "The plates sink back with a dull thunk."}
        {state === "idle" && (pressed.length ? `${pressed.length} of 4…` : "Step on the plates in order.")}
      </p>
      {state === "solved" && (
        <button type="button" className="chip" onClick={() => { setPressed([]); setState("idle"); }}>
          reset
        </button>
      )}
    </div>
  );
};

const SpikeTrap = () => {
  const states = ["retracted", "retracted", "warning", "extended", "extended"];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % states.length), 450);
    return () => clearInterval(id);
  }, [states.length]);
  return (
    <figure className="toy">
      <img className="px" src={sprite(`spike_trap_${states[i]}`)} width="128" height="128" alt="Spike trap cycling" />
      <figcaption>Spike Run · {states[i]}</figcaption>
    </figure>
  );
};

const Chest = () => {
  const [open, setOpen] = useState(false);
  return (
    <figure className="toy">
      <button type="button" className="toy-btn" onClick={() => setOpen((o) => !o)} aria-pressed={open}>
        <img className="px" src={sprite(`barrow_chest_${open ? "open" : "closed"}`)} width="128" height="128" alt={open ? "Open chest" : "Closed chest"} />
      </button>
      <figcaption>{open ? "250 gold, iron, potions" : "Reliquary · press F (or click)"}</figcaption>
    </figure>
  );
};

const Coins = () => {
  const [gold, setGold] = useState(0);
  const [last, setLast] = useState(null);
  const grab = () => {
    const amount = 3 + Math.floor(Math.random() * 16);
    setGold((g) => g + amount);
    setLast(amount);
  };
  return (
    <figure className="toy">
      <button type="button" className="toy-btn" onClick={grab}>
        <img className="px" src={sprite("dungeon_gold_coins")} width="128" height="128" alt="Gold coins" />
        {last && <span key={gold} className="coin-pop">+{last}</span>}
      </button>
      <figcaption>Purse: {gold} gold</figcaption>
    </figure>
  );
};

const DayNight = () => {
  const [i, setI] = useState(0);
  return (
    <div className="daynight">
      <div className="dn-frame">
        {dayNight.map((d, n) => (
          <img key={d.id} src={d.img} alt={`The village area at ${d.label.toLowerCase()}`} className={n === i ? "is-on" : ""} loading="lazy" />
        ))}
      </div>
      <div className="dn-controls">
        <input
          type="range"
          min="0"
          max={dayNight.length - 1}
          step="1"
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-label="Time of day"
        />
        <div className="dn-labels">
          {dayNight.map((d, n) => (
            <button key={d.id} type="button" className={n === i ? "is-on" : ""} onClick={() => setI(n)}>
              {d.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Forge = () => {
  const [lvl, setLvl] = useState(3);
  return (
    <div className="forge">
      <img className="px" src={forgeLevels[lvl]} width="256" height="256" alt={`Forge, level ${lvl + 1}`} />
      <div className="chip-row">
        {forgeLevels.map((_, n) => (
          <button key={n} type="button" className={`chip ${n === lvl ? "is-on" : ""}`} aria-pressed={n === lvl} onClick={() => setLvl(n)}>
            lvl {n + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

const formatDate = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const LogEntry = ({ entry, latest }) => (
  <li className={`log-entry ${latest ? "is-latest" : ""}`}>
    <div className="log-meta">
      <time dateTime={entry.date}>{formatDate(entry.date)}</time>
      <span className={`log-tag tag-${entry.tag}`}>{entry.tag}</span>
    </div>
    <div className="log-body">
      <h3>
        {latest && <span className="new-badge">New</span>}
        {entry.title}
      </h3>
      <ul>
        {entry.items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  </li>
);

const LyrenalPage = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = "Lyrenal · a pixel-art RPG by Andriw Tapanes";
    document.body.classList.add("lyr-body");
    const id = window.location.hash.slice(1);
    const frame = id
      ? requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
      : 0;
    return () => {
      document.title = prev;
      document.body.classList.remove("lyr-body");
      cancelAnimationFrame(frame);
    };
  }, []);

  const recent = devlog.slice(0, 6);
  const older = devlog.slice(6);

  return (
    <div className="lyr">
      <a className="skip-link" href="#lyr-main">
        Skip to content
      </a>
      <nav className="lyr-nav">
        <a href="/" className="lyr-back">
          <span aria-hidden="true">←</span> Andriw Tapanes
        </a>
        <div className="lyr-nav-links">
          <a href="#world">World</a>
          <a href="#bestiary">Bestiary</a>
          <a href="#barrow">Dungeon</a>
          <a href="#log">Devlog</a>
        </div>
      </nav>

      <main id="lyr-main">
        {/* HERO */}
        <header className="lyr-hero">
          <div className="stars" aria-hidden="true" />
          <Sprite src={frames("dove-fly", 5)} size={60} scale={1.5} fps={10} className="hero-dove" />
          <div className="lyr-hero-copy">
            <p className="lyr-kicker">A top-down pixel-art RPG · in development</p>
            <h1>Lyrenal</h1>
            <p className="hero-tag">
              The world restarted and its people got lost. Go find them, bring them
              home, and build somewhere worth coming back to.
            </p>
            <div className="hero-actions">
              <a className="lyr-btn" href="#log">
                What's new
              </a>
              <a className="lyr-btn ghost" href="#barrow">
                Enter the Barrow
              </a>
            </div>
          </div>
          <div className="hero-scene" aria-hidden="true">
            <Sprite src={frames("player-idle", 4)} size={76} scale={3} fps={5} className="hero-player" />
            <Sprite src={frames("campfire", 7)} size={48} scale={3} fps={9} className="hero-fire" />
            <Sprite src={frames("dandelion", 9)} size={32} scale={3} fps={7} className="hero-dandelion" />
            <div className="hero-ground" />
          </div>
        </header>

        <ul className="stat-strip" aria-label="Project stats">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        {/* LOOP */}
        <section id="world" className="lyr-section">
          <SectionHead kicker="The loop" title="Wander. Find. Recruit. Settle. Grow.">
            Combat and crafting are there to support one idea: you are rebuilding a
            world one lost person at a time.
          </SectionHead>
          <ol className="loop">
            {loop.map((l, n) => (
              <li key={l.step}>
                <div className="loop-art">
                  {l.img ? (
                    <Sprite src={l.img} size={l.size} scale={l.size > 70 ? 2.2 : 2.6} fps={7} />
                  ) : (
                    <img className="px" src={l.still} width="120" height="120" alt="" />
                  )}
                </div>
                <span className="loop-n">0{n + 1}</span>
                <h3>{l.step}</h3>
                <p>{l.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* VILLAGES */}
        <section className="lyr-section split">
          <div>
            <SectionHead kicker="Villages" title="Leave for a while. Come back to a town.">
              Settled villagers earn gold, gossip and building offers while you're
              away. Each profession unlocks its own building: forge, sawmill,
              apothecary, farm, church, watchtower, masonry and an astrologer's
              tower. Each one upgrades through four levels.
            </SectionHead>
            <ul className="feature-list">
              <li><b>Forge + furnace:</b> smelt ore, hammer out stone and iron tools.</li>
              <li><b>Sawmill:</b> planks, barrels and furniture you can put anywhere.</li>
              <li><b>Camp tent:</b> rest until morning, or shop for potions.</li>
              <li><b>Fast travel</b> between the villages you've founded.</li>
            </ul>
          </div>
          <Forge />
        </section>

        {/* DAY NIGHT */}
        <section className="lyr-section">
          <SectionHead kicker="Ten-minute days" title="Drag the sun.">
            Seven minutes of day, three of night. After dark the colour drains to
            blue, your lantern comes on, and anything you fight pulls you into an
            arena. Sleeping starts to look like a good idea.
          </SectionHead>
          <DayNight />
        </section>

        {/* BESTIARY */}
        <section id="bestiary" className="lyr-section">
          <SectionHead kicker="Cast & bestiary" title="Friends, foes and one very rude necromancer.">
            Every character walks in eight directions. Tap the chips to swap animations.
          </SectionHead>
          <div className="cast-grid">
            {cast.map((c) => (
              <CastCard key={c.name} who={c} />
            ))}
          </div>
          <div className="fireball-lane" aria-hidden="true">
            <Sprite src={frames("fireball", 9)} size={34} scale={2} fps={14} className="fireball" />
          </div>
        </section>

        {/* BARROW */}
        <section id="barrow" className="lyr-section barrow">
          <SectionHead kicker="New · December 5, 2026" title="Huntmaster's Barrow">
            The rocky cave east of Willinham's Cave finally goes somewhere. Eight
            chambers of wolves, spikes, plates and old bones, with a chest at the end
            worth the trouble.
          </SectionHead>
          <div className="barrow-grid">
            <figure className="barrow-map">
              <img src={shot("barrow-map", "png")} alt="Top-down map of Huntmaster's Barrow" width="640" height="1058" loading="lazy" />
              <figcaption>The whole barrow, straight out of the Unity editor.</figcaption>
            </figure>
            <ol className="chambers">
              {chambers.map((c) => (
                <li key={c.name}>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="hall">
            <figure>
              <img src={shot("barrow-hall")} alt="The Hall of the Hunt, with four creature plates on the floor" width="1008" height="672" loading="lazy" />
              <figcaption>Hall of the Hunt. The scroll in the middle holds the verse.</figcaption>
            </figure>
            <div>
              <h3 className="hall-title">Try the plates</h3>
              <p className="muted">
                In the game each plate stays down for six seconds, just enough to walk
                the order. Here you get as long as you like.
              </p>
              <PlatePuzzle />
            </div>
          </div>

          <div className="toys">
            <SpikeTrap />
            <Chest />
            <Coins />
          </div>
        </section>

        {/* ART SHELF */}
        <section className="lyr-section">
          <SectionHead kicker="The art shelf" title="Small things, scaled up.">
            Lyrenal runs at 32 pixels per tile. Here's a handful of the props,
            pickups and buildings, at three or four times size with every pixel kept sharp.
          </SectionHead>
          <ul className="shelf">
            {shelf.map((s) => (
              <li key={s.img} title={s.label}>
                <img className="px" src={sprite(s.img)} width="96" height="96" alt={s.label} loading="lazy" />
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
          <ul className="shelf big">
            {bigShelf.map((s) => (
              <li key={s.img}>
                <img className="px" src={sprite(s.img)} width="192" height="192" alt={s.label} loading="lazy" />
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* GALLERY */}
        <section className="lyr-section">
          <SectionHead kicker="Screenshots" title="From the editor, as of this week." />
          <div className="gallery">
            {gallery.map((g) => (
              <figure key={g.img}>
                <img src={g.img} alt={g.caption} width="1008" height="630" loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* DEVLOG */}
        <section id="log" className="lyr-section">
          <SectionHead kicker="Devlog" title="What's new in Lyrenal">
            Newest first. Five months of building, one save point at a time.
          </SectionHead>
          <ol className="log">
            {recent.map((e, n) => (
              <LogEntry key={e.date + e.title} entry={e} latest={n === 0} />
            ))}
          </ol>
          <details className="log-older">
            <summary>Earlier entries ({older.length})</summary>
            <ol className="log">
              {older.map((e) => (
                <LogEntry key={e.date + e.title} entry={e} />
              ))}
            </ol>
          </details>
        </section>

        {/* TECH */}
        <section className="lyr-section tech">
          <SectionHead kicker="Under the hood" title="How it's made" />
          <dl className="tech-grid">
            <div><dt>Engine</dt><dd>Unity 6, C#, 2D, the new Input System</dd></div>
            <div><dt>Art</dt><dd>Pixel art generated and edited with PixelLab, 32 px per tile</dd></div>
            <div><dt>Dialogue</dt><dd>Yarn Spinner, with a custom pixel dialogue box</dd></div>
            <div><dt>Terrain</dt><dd>A homemade corner-Wang autotiler, with stacked cliff levels and ramps</dd></div>
            <div><dt>Look</dt><dd>A colour-grade shader keyed across the day, banded point lights and dithered shadows</dd></div>
            <div><dt>Dungeons</dt><dd>Built by editor scripts and loaded as their own scenes</dd></div>
          </dl>
        </section>
      </main>

      <footer className="lyr-footer">
        <Sprite src={frames("skeleton-walk", 6)} size={54} scale={1.5} fps={8} className="footer-skel" />
        <p>
          Lyrenal is a work in progress by <a href="/">Andriw Tapanes</a>.
        </p>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }); }}>
          Back to the surface ↑
        </a>
      </footer>
    </div>
  );
};

export default LyrenalPage;
