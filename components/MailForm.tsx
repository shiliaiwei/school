"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { ProgramOption } from "@/data/content";
import { site } from "@/data/site";
import { encryptedApiReady, submitEncryptedForm, type FormType } from "@/lib/form-security";

export function MailForm({
  subject, submitLabel, note, title, text, formType = "website", children,
}: {
  subject: string; submitLabel: string; note: string; title?: string; text?: string;
  formType?: FormType; children: ReactNode;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields: Record<string, string> = {};
    data.forEach((value, key) => { fields[key] = String(value); });

    if (encryptedApiReady) {
      setStatus("sending");
      try {
        if (await submitEncryptedForm(formType, fields)) {
          setStatus("sent");
          event.currentTarget.reset();
          return;
        }
      } catch {
        // Fall through to the email fallback below. Never send plaintext to the API.
      }
      setStatus("error");
    }

    const lines = Object.entries(fields).map(([key, value]) => `${key}: ${value}`);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  return (
    <form className="mail-form" onSubmit={onSubmit}>
      {title ? (
        <div className="form-head">
          <small>SNP International School · Cambodia</small>
          <h3>{title}</h3>
          {text ? <p>{text}</p> : null}
        </div>
      ) : null}
      {children}
      <button type="submit" className="button button-green" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : submitLabel}
      </button>
      {status === "sent" ? <p className="form-status" role="status">Sent. Our office will contact you.</p> : null}
      {status === "error" ? <p className="form-status" role="status">Your email app will open instead.</p> : null}
      <p className="form-note">{note}</p>
    </form>
  );
}

export function TextField({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label>
      {label}
      <input name={name} type={type} required={required} placeholder={label} autoComplete={type === "tel" ? "tel" : "name"} />
    </label>
  );
}

export function SelectField({ label, name, options }: { label: string; name: string; options: ProgramOption[] }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(options[0]);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const groups = [...new Set(options.map((option) => option.group))];

  useEffect(() => {
    function close(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <div className="select-field" ref={rootRef}>
      <span className="select-label" id={`${listId}-label`}>{label}</span>
      <input type="hidden" name={name} value={selected.value} />
      <button
        type="button"
        className={`select-button${open ? " open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${listId}-label`}
        onClick={() => setOpen((value) => !value)}
      >
        <span>
          <strong>{selected.label}</strong>
          <small>{selected.detail}</small>
        </span>
        <span className="select-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="m5 9 7 7 7-7" /></svg></span>
      </button>
      {open ? (
        <div className="select-panel" id={listId} role="listbox" aria-labelledby={`${listId}-label`}>
          {groups.map((group) => (
            <div key={group}>
              <p className="select-group">{group}</p>
              {options.filter((option) => option.group === group).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={option.value === selected.value}
                  className={option.value === selected.value ? "on" : ""}
                  onClick={() => { setSelected(option); setOpen(false); }}
                >
                  <span>
                    <strong>{option.label}</strong>
                    <small>{option.detail}</small>
                  </span>
                  {option.value === selected.value ? <b aria-hidden="true">✓</b> : null}
                </button>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function ProgramField({ options }: { options: ProgramOption[] }) {
  return <SelectField label="Program" name="Program" options={options} />;
}


export function DateField({ label, name }: { label: string; name: string }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Date | null>(null);
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    function close(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];
  const monthName = view.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const value = selected
    ? `${selected.getFullYear()}-${String(selected.getMonth() + 1).padStart(2, "0")}-${String(selected.getDate()).padStart(2, "0")}`
    : "";
  const shown = selected
    ? selected.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "long", year: "numeric" })
    : "Select date";
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);

  return (
    <div className="select-field date-field" ref={rootRef}>
      <span className="select-label" id={`${listId}-label`}>{label}</span>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        className={`select-button date-button${open ? " open" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${listId}-label`}
        onClick={() => setOpen((v) => !v)}
      >
        <span><strong>{shown}</strong></span>
        <span className="select-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="m5 9 7 7 7-7" /></svg></span>
      </button>
      {open ? (
        <div className="calendar-panel" id={listId} role="dialog" aria-label={label}>
          <div className="calendar-head">
            <button type="button" aria-label="Previous month" disabled={!canPrev}
              onClick={() => setView(new Date(year, month - 1, 1))}>‹</button>
            <strong>{monthName}</strong>
            <button type="button" aria-label="Next month"
              onClick={() => setView(new Date(year, month + 1, 1))}>›</button>
          </div>
          <div className="calendar-week" aria-hidden="true">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <span key={d}>{d}</span>)}
          </div>
          <div className="calendar-days">
            {cells.map((day, i) => day === null ? <span key={`empty-${i}`} /> : (
              <button
                key={day.toISOString()}
                type="button"
                disabled={day < today}
                aria-pressed={selected?.getTime() === day.getTime()}
                className={[
                  day.getTime() === today.getTime() ? "today" : "",
                  selected?.getTime() === day.getTime() ? "on" : "",
                ].join(" ").trim()}
                onClick={() => { setSelected(day); setOpen(false); }}
              >
                {day.getDate()}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function MessageField() {
  return (
    <label>
      Message
      <textarea name="Message" rows={4} placeholder="How can we help?" />
    </label>
  );
}
