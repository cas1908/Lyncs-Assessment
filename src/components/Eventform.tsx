"use client";

import { ACCENT_COLORS } from "@/lib/countdown";
import { CountdownEvent } from "@/lib/types";
import { useState } from "react";

interface EventFormProps {
  initial?: CountdownEvent;
  onSubmit: (data: Omit<CountdownEvent, "id" | "createdAt">) => void;
  onCancel: () => void;
}

function toLocalDatetimeValue(isoString: string): string {
  const d = new Date(isoString);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function EventForm({
  initial,
  onSubmit,
  onCancel,
}: EventFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [date, setDate] = useState(
    initial?.date ? toLocalDatetimeValue(initial.date) : "",
  );
  const [description, setDescription] = useState(initial?.description ?? "");
  const [accentColor, setAccentColor] = useState(
    initial?.accentColor ?? ACCENT_COLORS[0],
  );
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Event name is required";
    if (!date) e.date = "Date is required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSubmit({
      name: name.trim(),
      date: new Date(date).toISOString(),
      description: description.trim() || undefined,
      accentColor,
    });
  };

  return (
    <form className="event-form" onSubmit={handleSubmit} noValidate>
      {/* Name */}
      <div className="form-field">
        <label className="form-label" htmlFor="event-name">
          Event Name
        </label>
        <input
          id="event-name"
          className={`form-input ${errors.name ? "form-input--error" : ""}`}
          type="text"
          placeholder="e.g. Sarah's Birthday"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
          }}
          autoFocus
          maxLength={60}
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="event-date">
          Date & Time
        </label>
        <input
          id="event-date"
          className={`form-input ${errors.date ? "form-input--error" : ""}`}
          type="datetime-local"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
          }}
        />
        {errors.date && <span className="form-error">{errors.date}</span>}
      </div>

      {/* Description */}
      <div className="form-field">
        <label className="form-label" htmlFor="event-desc">
          Description <span className="form-optional">(optional)</span>
        </label>
        <textarea
          id="event-desc"
          className="form-input form-textarea"
          placeholder="A little note about this event…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          maxLength={120}
        />
      </div>

      <div className="form-field">
        <label className="form-label">Accent Color</label>
        <div className="color-picker">
          {ACCENT_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={`color-swatch ${accentColor === color ? "color-swatch--active" : ""}`}
              style={{ "--swatch-color": color } as React.CSSProperties}
              onClick={() => setAccentColor(color)}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {initial ? "Save Changes" : "Add Event"}
        </button>
      </div>
    </form>
  );
}
