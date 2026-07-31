import { useEffect, useState } from 'react';

interface ClockConfig {
  id: string;
  flag: string;
  city: string;
  timeZone: string;
}

const CLOCKS: ClockConfig[] = [
  {
    id: 'manila',
    flag: '🇵🇭',
    city: 'Manila, Philippines',
    timeZone: 'Asia/Manila',
  },
  {
    id: 'boise',
    flag: '🇺🇸',
    city: 'Boise, Idaho, USA',
    timeZone: 'America/Boise',
  },
  {
    id: 'nyc',
    flag: '🇺🇸',
    city: 'New York City, USA',
    timeZone: 'America/New_York',
  },
];

function formatClock(timeZone: string, now: Date) {
  const timeFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return {
    time: timeFormatter.format(now),
    date: dateFormatter.format(now),
  };
}

export default function App() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6 sm:p-12 font-sans antialiased selection:bg-slate-200">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
        {CLOCKS.map((clock) => {
          const { time, date } = formatClock(clock.timeZone, now);

          return (
            <div
              key={clock.id}
              className="flex flex-col items-center text-center py-8 sm:py-10 px-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
            >
              <div className="flex items-center gap-2 text-sm sm:text-base font-medium text-slate-600 tracking-wide">
                <span className="text-lg leading-none">{clock.flag}</span>
                <span>{clock.city}</span>
              </div>

              <div className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-slate-900 tabular-nums font-mono">
                {time}
              </div>

              <div className="mt-3 text-xs sm:text-sm font-normal text-slate-500">
                {date}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}

