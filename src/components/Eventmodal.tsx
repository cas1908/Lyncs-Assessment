"use client";

import { CountdownEvent } from "@/lib/types";
import { useEffect, useRef } from "react";
import EventForm from "./Eventform";

interface EventModalProps {
  isOpen: boolean;
  editingEvent?: CountdownEvent;
  onClose: () => void;
  onSubmit: (data: Omit<CountdownEvent, "id" | "createdAt">) => void;
}

export default function EventModal({
  isOpen,
  editingEvent,
  onClose,
  onSubmit,
}: EventModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={editingEvent ? "Edit event" : "Add new event"}
    >
      <div className="modal-panel" ref={dialogRef}>
        <div className="modal-header">
          <h2 className="modal-title">
            {editingEvent ? "Edit Event" : "New Countdown"}
          </h2>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <EventForm
          initial={editingEvent}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}
