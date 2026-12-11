"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

export default function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: site.timezone, timeZoneName: "short" });
    const run = () => setT(fmt.format(new Date()));
    run();
    const id = setInterval(run, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="foot-time">{t || " "}</span>;
}
