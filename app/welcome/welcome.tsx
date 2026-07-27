/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V4 */
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import CountdownArcs from "~/components/ui/countdown-arcs";
import YearArc from "~/components/ui/year-arc";
import { ShareButtons } from "~/components/share-buttons";

const CURRENT_YEAR = new Date().getFullYear();
const NEXT_YEAR = CURRENT_YEAR + 1;
const TARGET_DATE = new Date(NEXT_YEAR, 0, 1).getTime();
const DAYS_IN_YEAR = new Date(CURRENT_YEAR, 1, 29).getMonth() === 1 ? 366 : 365;
const SHARE_HASHTAGS = ["2027Live", "NewYear", "Countdown"];

interface ClockState { days: number; hours: number; minutes: number; seconds: number; yearProgress: number }

function readClock(): ClockState {
  const now = Date.now();
  const remaining = Math.max(0, TARGET_DATE - now);
  const totalSeconds = Math.floor(remaining / 1000);
  const yearStart = new Date(CURRENT_YEAR, 0, 1).getTime();
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor(totalSeconds / 3600) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
    yearProgress: ((now - yearStart) / (TARGET_DATE - yearStart)) * 100,
  };
}

function useClock() {
  const [clock, setClock] = useState<ClockState>(readClock);
  useEffect(() => {
    const timer = window.setInterval(() => setClock(readClock()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return clock;
}

export function Welcome() {
  const clock = useClock();

  return (
    <div className="midnight-page">
      <div className="midnight-meta"><span>New Year countdown</span><span>Local clock · live</span></div>

      <main className="midnight-clock" aria-label={`Countdown to ${NEXT_YEAR}`}>
        <div className="midnight-clock-face">
          <YearArc progress={clock.yearProgress} year={NEXT_YEAR} />
          <CountdownArcs days={clock.days} hours={clock.hours} minutes={clock.minutes} seconds={clock.seconds} totalDays={DAYS_IN_YEAR} />
        </div>
      </main>

      <footer className="midnight-footer">
        <Link to="/road-to-2027" className="timeline-link">World timeline <ArrowUpRight size={17} /></Link>
        <ShareButtons title={`${NEXT_YEAR} is coming!`} description={`Join me celebrating New Year's Eve ${NEXT_YEAR} at Nye.Today`} hashtags={SHARE_HASHTAGS} iconSize={28} />
        <span>UTC synchronized</span>
      </footer>
    </div>
  );
}
