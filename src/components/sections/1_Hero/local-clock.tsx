"use client";

import { useEffect, useState } from "react";

const currentTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export default function LocalClock() {
  const [current, setCurrent] = useState<Date | null>(null);

  useEffect(() => {
    function update() {
      setCurrent(new Date());
    }

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-0.5 text-small justify-center">
      <span className="bg-emerald-500 size-1.5 rounded-full" />

      <div className="flex gap-2 items-baseline pl-3.5">
        <time className="text-body-semibold tabular-nums">
          {current ? currentTime.format(current) : "--:--:--"}
        </time>
        <span className="text-muted-foreground">(GMT+7)</span>
      </div>
    </div>
  );
}
