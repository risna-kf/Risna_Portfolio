"use client";

import React, { useState, useEffect } from "react";
import { Clock } from "lucide-react";

export default function LiveClock() {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Formatter for Sri Lanka (Asia/Colombo)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Colombo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      setTimeStr(formatter.format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-[#F6F8FC] border border-[#E2E8F0] px-3.5 py-1.5 text-[11px] font-bold text-[#09152B] shadow-xs">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <Clock className="w-3 h-3 text-[#065F46]" />
      <span>Colombo (UTC+5:30):</span>
      <span className="font-mono text-[#065F46] font-semibold min-w-[72px]">
        {timeStr || "10:25:00 PM"}
      </span>
    </div>
  );
}
