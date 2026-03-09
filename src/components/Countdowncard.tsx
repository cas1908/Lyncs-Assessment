"use client";

import {
  formatEventDate,
  getTierLabel,
  getTimeRemaining,
} from "@/lib/countdown";
import { CountdownEvent } from "@/lib/types";
import { useState, useEffect } from "react";

interface CountdownCardProps {
  event: CountdownEvent;
  index: number;
  onEdit: (event: CountdownEvent) => void;
  onDelete: (id: string) => void;
}

export default function CountdownCard({
  event,
  index,
  onEdit,
  onDelete,
}: CountdownCardProps) {
  const [time, setTime] = useState(() => getTimeRemaining(event.date));
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const tick = () => setTime(getTimeRemaining(event.date));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [event.date]);

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(event.id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  const tierClass = `card card--${time.tier}`;

  return (
    <article
      className={tierClass}
      style={
        {
          "--accent": event.accentColor,
          animationDelay: `${index * 80}ms`,
        } as React.CSSProperties
      }
    >
      <div className="card-glow" />

      <div className="card-tier">
        <span className="tier-dot" />
        {getTierLabel(time.tier)}
      </div>

      <h2 className="card-title">{event.name}</h2>
      {event.description && (
        <p className="card-description">{event.description}</p>
      )}

      {time.isPast ? (
        <div className="time-past">
          <span className="past-label">Happened</span>
          <div className="time-units">
            <TimeUnit value={time.days} label="days ago" />
          </div>
        </div>
      ) : (
        <div className="time-units">
          {time.days > 0 && <TimeUnit value={time.days} label="days" />}
          <TimeUnit value={time.hours} label="hrs" />
          <TimeUnit value={time.minutes} label="min" />
          <TimeUnit value={time.seconds} label="sec" />
        </div>
      )}

      <div className="card-date">{formatEventDate(event.date)}</div>

      {/* Progress bar (only for non-past, within 30 days) */}
      {!time.isPast && time.tier !== "distant" && (
        <ProgressBar event={event} total={time.total} tier={time.tier} />
      )}

      <div className="card-actions">
        <button
          className="card-action card-action--edit"
          onClick={() => onEdit(event)}
          aria-label="Edit event"
        >
          Edit
        </button>
        <button
          className={`card-action card-action--delete ${confirmDelete ? "card-action--confirm" : ""}`}
          onClick={handleDelete}
          aria-label="Delete event"
        >
          {confirmDelete ? "Sure?" : "Delete"}
        </button>
      </div>
    </article>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="time-unit">
      <span className="time-value">{String(value).padStart(2, "0")}</span>
      <span className="time-label">{label}</span>
    </div>
  );
}

function ProgressBar({
  event,
  total,
}: {
  event: CountdownEvent;
  total: number;
  tier?: string;
}) {
  const created = new Date(event.createdAt).getTime();
  const target = new Date(event.date).getTime();
  const fullDuration = target - created;
  const elapsed = fullDuration - total;
  const pct = Math.min(100, Math.max(0, (elapsed / fullDuration) * 100));

  return (
    <div className="progress-bar" title={`${Math.round(pct)}% of time elapsed`}>
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
