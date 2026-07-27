/* Hallmark · pre-emit critique: P5 H5 E4 S5 R4 V5 */
import { memo, useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { ShareButtons } from "~/components/share-buttons";

const CURRENT_YEAR = new Date().getFullYear();
const NEXT_YEAR = CURRENT_YEAR + 1;
const TARGET_DATE = new Date(NEXT_YEAR, 0, 1, 0, 0, 0).getTime();
const SHARE_HASHTAGS = ["2027Live", "NewYear", "Countdown"];

interface CountdownTime { days: number; hours: number; minutes: number; seconds: number }

function calcCountdown(): CountdownTime {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  const total = Math.floor(diff / 1000);
  return { days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60 };
}

function useCountdown() {
  const [time, setTime] = useState<CountdownTime>(calcCountdown);
  useEffect(() => {
    const timer = setInterval(() => setTime(calcCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

const CountdownUnit = memo(function CountdownUnit({ value, label, lead = false }: { value: number; label: string; lead?: boolean }) {
  return (
    <div className="countdown-unit" data-lead={lead}>
      <span className="countdown-value">{String(value).padStart(2, "0")}</span>
      <span className="countdown-label">{label}</span>
    </div>
  );
});

export function Welcome() {
  const countdown = useCountdown();

  return (
    <div className="countdown-page">
      <section className="countdown-marquee">
        <motion.div className="marquee-copy" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="edition-line"><span>International edition</span><span>Vol. {NEXT_YEAR}</span></p>
          <h1>The year turns<br />everywhere.</h1>
          <p className="marquee-deck">Follow midnight as it travels west — one city, one time zone, one celebration at a time.</p>
          <Link to="/road-to-2027" className="timeline-link">Open the world timeline <ArrowUpRight size={17} /></Link>
        </motion.div>

        <motion.div className="year-signal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18, duration: 0.7 }} aria-hidden="true">
          <span>{NEXT_YEAR}</span>
          <div className="signal-orbit"><i /><i /><i /></div>
          <p>Midnight moves west</p>
        </motion.div>
      </section>

      <section className="countdown-board" aria-label={`Countdown to ${NEXT_YEAR}`}>
        <div className="board-heading">
          <span>Time remaining</span>
          <span>UTC synchronized</span>
        </div>
        <div className="countdown-grid" aria-live="polite">
          <CountdownUnit value={countdown.days} label="Days" lead />
          <CountdownUnit value={countdown.hours} label="Hours" />
          <CountdownUnit value={countdown.minutes} label="Minutes" />
          <CountdownUnit value={countdown.seconds} label="Seconds" />
        </div>
      </section>

      <footer className="editorial-footer">
        <p>A live field guide to New Year’s Eve across the globe.</p>
        <ShareButtons title={`${NEXT_YEAR} is coming!`} description={`Join me celebrating New Year's Eve ${NEXT_YEAR}! Watch the live countdown at Nye.Today`} hashtags={SHARE_HASHTAGS} iconSize={28} />
        <p>Updated every second · © {CURRENT_YEAR}</p>
      </footer>
    </div>
  );
}
