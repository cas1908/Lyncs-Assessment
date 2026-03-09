"use client";

import { getTimeRemaining } from "@/lib/countdown";
import { CountdownEvent } from "@/lib/types";
import CountdownCard from "./Countdowncard";
import EmptyState from "./EmptyState";

interface CountdownGridProps {
  events: CountdownEvent[];
  onAdd: () => void;
  onEdit: (event: CountdownEvent) => void;
  onDelete: (id: string) => void;
}

function sortEvents(events: CountdownEvent[]): CountdownEvent[] {
  const tierOrder = { critical: 0, soon: 1, upcoming: 2, distant: 3, past: 4 };
  return [...events].sort((a, b) => {
    const ta = getTimeRemaining(a.date);
    const tb = getTimeRemaining(b.date);
    const tierDiff = tierOrder[ta.tier] - tierOrder[tb.tier];
    if (tierDiff !== 0) return tierDiff;
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });
}

export default function CountdownGrid({
  events,
  onAdd,
  onEdit,
  onDelete,
}: CountdownGridProps) {
  if (events.length === 0) {
    return <EmptyState onAdd={onAdd} />;
  }

  const sorted = sortEvents(events);

  return (
    <main className="grid-container">
      <div className="countdown-grid">
        {sorted.map((event, i) => (
          <CountdownCard
            key={event.id}
            event={event}
            index={i}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </main>
  );
}
