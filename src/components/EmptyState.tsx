"use client";

interface EmptyStateProps {
  onAdd: () => void;
}

export default function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <main className="empty-state">
      <div className="empty-inner">

        <div className="empty-orbs">
          <div className="orb-ring">
            <div className="orb orb--1" />
          </div>
          <div className="orb-ring orb-ring--2">
            <div className="orb orb--2" />
          </div>
          <div className="orb-ring orb-ring--3">
            <div className="orb orb--3" />
          </div>
          <div className="orb-center" />
        </div>

        <h2 className="empty-title">No events in orbit</h2>
        <p className="empty-sub">
          Add your first countdown — a birthday, launch, deadline, or anything
          worth watching.
        </p>
        <button className="btn-add btn-add--large" onClick={onAdd}>
          <span className="btn-add-icon">+</span>
          Add your first event
        </button>
      </div>
    </main>
  );
}
