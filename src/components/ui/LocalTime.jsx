import { useEffect, useState } from "react";

export default function LocalTime({ className = "" }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const interval = window.setInterval(tick, 30000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className={className} aria-label={`Local time in Jaipur: ${time || "loading"} IST`}>
      {time || "--:--"} IST
    </span>
  );
}
