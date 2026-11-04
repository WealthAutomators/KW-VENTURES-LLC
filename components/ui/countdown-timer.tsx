"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  endTime: string;
  className?: string;
  variant?: "default" | "onDark";
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function calculateTimeLeft(endTime: string) {
  const diff = new Date(endTime).getTime() - Date.now();
  if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0 };
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({ endTime, className, variant = "default" }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(new Date(0).toISOString()));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(endTime));
    const interval = setInterval(() => setTimeLeft(calculateTimeLeft(endTime)), 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  const onDark = variant === "onDark";

  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        {[
          { label: "Hrs", value: timeLeft.hours },
          { label: "Min", value: timeLeft.minutes },
          { label: "Sec", value: timeLeft.seconds },
        ].map((unit) => (
          <div key={unit.label} className="flex flex-col items-center">
            <span
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-md text-sm font-semibold",
                onDark
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-primary text-primary-foreground"
              )}
            >
              {pad(unit.value)}
            </span>
            <span
              className={cn(
                "mt-1 text-[10px] uppercase tracking-wider",
                onDark ? "text-white/50" : "text-muted-foreground"
              )}
            >
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
