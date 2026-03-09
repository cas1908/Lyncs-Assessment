"use client";

interface HeaderProps {
  eventCount: number;
  onAdd: () => void;
}

export default function Header({ eventCount, onAdd }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="brand-mark">
            <span className="brand-dot" />
            <span className="brand-dot brand-dot--2" />
            <span className="brand-dot brand-dot--3" />
          </div>
          <div>
            <h1 className="brand-title">ORBIT</h1>
            <p className="brand-sub">Event Countdown Collection</p>
          </div>
        </div>

        <div className="header-right">
          {eventCount > 0 && (
            <span className="event-count">
              {eventCount} {eventCount === 1 ? "event" : "events"}
            </span>
          )}
          <button
            className="btn-add"
            onClick={onAdd}
            aria-label="Add new event"
          >
            <span className="btn-add-icon">+</span>
            <span>New Event</span>
          </button>
        </div>
      </div>
    </header>
  );
}
