import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EMOJIS = ["✨", "💛", "🌼", "🌞", "🌸", "🌟", "🫶", "🌊", "🎧", "🍯"];
const NAME = "Nitty";

// Base compliments WITHOUT a name
const BASE_COMPLIMENTS = [
  "You make rooms feel lighter just by walking in.",
  "Your laugh is lowkey contagious.",
  "You’re the calm in everyone’s chaos.",
  "Your taste in music is elite.",
  "People feel heard when they talk to you.",
  "Your kindness is the kind people remember.",
  "You make small moments feel important.",
  "Your texts are serotonin boosts.",
  "You pull off effortless and thoughtful at the same time.",
  "I guarantee that someone smiled today because of you.",
  "You’re the person people feel safe around.",
  "You make everything you touch a little prettier.",
  "Your laugh could fix a bad mood instantly.",
  "You somehow always say the right thing.",
  "You make awkward moments feel easy.",
  "You have an unmatched sense of humor.",
  "You radiate warmth like sunshine.",
  "Your energy is instantly comforting.",
  "You make the ordinary feel special.",
  "People trust you without even realizing why.",
  "You’re the human version of a good playlist.",
  "Like the first sip of coffee on a good morning — that’s you.",
  "You bring out the best in everyone.",
  "You make people want to be better.",
  "You somehow always look effortlessly put together.",
  "You’re funny in a way that never feels forced.",
  "You have that rare kind of sincerity.",
  "You make people feel like they belong.",
  "Your smile is proof that good energy exists.",
  "You could talk your way out of any bad day.",
  "You have such an underrated confidence.",
  "You make people feel seen.",
  "You’re unintentionally cool.",
  "You’ve got good-vibes aura written all over you.",
  "You’re the human form of a sunny playlist.",
  "You always know what song fits the mood.",
  "You’re effortlessly interesting.",
  "Your optimism is contagious.",
  "You’re someone people brag about knowing.",
  "You’re a reminder that nice ≠ boring.",
  "You’re proof that calm confidence is powerful.",
  "You can make anything a little more fun.",
  "Your timing for jokes is elite.",
  "People feel lucky to be around you.",
  "You’re subtly magnetic.",
  "You make slow days feel less slow.",
  "You have the best reaction faces.",
  "You’re quietly impressive.",
  "You make hard tasks look easy.",
  "You’re the kind of person people miss before you’re even gone.",
  "You could make a stranger smile without trying.",
  "You’re impossible not to like.",
  "You’re the perfect mix of chill and fun.",
  "People remember your laugh.",
  "You’re genuinely unforgettable.",
  "People feel lighter around you.",
  "You’re just really good at being you.",
  "You’re quietly the best part of a lot of people’s day.",
];

function randomItem(arr, exclude) {
  if (!arr.length) throw new Error("Empty array");
  let pick = arr[Math.floor(Math.random() * arr.length)];
  if (exclude && arr.length > 1) {
    while (pick === exclude) pick = arr[Math.floor(Math.random() * arr.length)];
  }
  return pick;
}

function useEmojiBurst() {
  const [burst, setBurst] = useState([]);
  const idRef = useRef(0);
  function trigger() {
    const particles = Array.from({ length: 18 }).map(() => ({
      id: idRef.current++,
      emoji: randomItem(EMOJIS),
      x: (Math.random() - 0.5) * 220,
      y: -Math.random() * 220 - 80,
      rot: (Math.random() - 0.5) * 90,
    }));
    setBurst(particles);
    setTimeout(() => setBurst([]), 1200);
  }
  return { burst, trigger };
}

export default function ComplimentJar() {
  // Build a list where ~1/3 are personalized with NAME
  const compliments = useMemo(() => {
    const arr = [...BASE_COMPLIMENTS];
    const target = Math.max(1, Math.round(arr.length / 3));
    const picks = new Set();
    while (picks.size < target) {
      picks.add(Math.floor(Math.random() * arr.length));
    }
    return arr.map((c, i) =>
      picks.has(i)
        ? `${NAME}, ${c.replace(
            /^you/i,
            (m) => m[0].toUpperCase() + m.slice(1)
          )}`
        : c
    );
  }, []);

  const [current, setCurrent] = useState(() => randomItem(compliments));
  const [history, setHistory] = useState([]);
  const { burst, trigger } = useEmojiBurst();

  function nextCompliment() {
    const next = randomItem(compliments, current);
    setHistory((h) => [current, ...h].slice(0, 6));
    setCurrent(next);
    trigger();
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(current);
    } catch {}
  }

  const gradient = useMemo(
    () => ({
      backgroundImage:
        "radial-gradient(1200px 500px at 20% -10%, rgba(255,238,170,.25), transparent)," +
        "radial-gradient(900px 500px at 120% 10%, rgba(187,230,255,.25), transparent)," +
        "linear-gradient(180deg, #ffffff, #f7fbff)",
    }),
    []
  );

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-6"
      style={gradient}
    >
      <div className="w-full max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Nitty Moore Compliments!
          </h1>
          <p className="text-slate-600 mt-2">
            Tap the button for a randomized compliment — Yours, Santi
          </p>
        </motion.div>

        <div className="relative">
          {/* Confetti layer */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <AnimatePresence>
              {burst.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.5, rotate: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: p.rot,
                    x: p.x,
                    y: p.y,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                  className="absolute text-2xl md:text-3xl"
                >
                  {p.emoji}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Card */}
          <motion.div
            key={current}
            initial={{ rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="rounded-3xl shadow-xl bg-white/80 backdrop-blur p-6 md:p-8 border border-slate-100"
          >
            <p className="text-xl md:text-2xl text-center leading-relaxed">
              {current}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={nextCompliment}
                className="px-5 py-3 rounded-full bg-black text-white hover:bg-slate-900 cursor-pointer hover:cursor-pointer active:scale-[0.99] transition"
              >
                New compliment
              </button>
              <button
                onClick={copyToClipboard}
                className="px-5 py-3 rounded-full bg-white border border-slate-300 hover:bg-slate-50 cursor-pointer hover:cursor-pointer active:scale-[0.99] transition"
              >
                Copy text
              </button>
            </div>
          </motion.div>
        </div>

        {history.length > 0 && (
          <div className="mt-6">
            <p className="text-sm uppercase tracking-wide text-slate-500 mb-2">
              Recent pulls
            </p>
            <ul className="grid grid-cols-1 gap-2">
              {history.map((h, i) => (
                <li
                  key={i}
                  className="text-slate-700 text-sm bg-white/70 rounded-xl border border-slate-100 px-4 py-2"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
