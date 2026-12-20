"use client";

import type { FormEvent, ReactNode } from "react";
import { site } from "@/data/site";

export function MailForm({ subject, submitLabel, note, children }: { subject: string; submitLabel: string; note: string; children: ReactNode }) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines: string[] = [];
    data.forEach((value, key) => lines.push(`${key}: ${String(value)}`));
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  return (
    <form className="mail-form" onSubmit={onSubmit}>
      {children}
      <button type="submit" className="button button-green">{submitLabel}</button>
      <p className="form-note">{note}</p>
    </form>
  );
}

export function TextField({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label>
      {label}
      <input name={name} type={type} required={required} autoComplete={type === "tel" ? "tel" : undefined} />
    </label>
  );
}

export function ProgramField({ options }: { options: string[] }) {
  return (
    <label>
      Program
      <select name="Program" defaultValue={options[0]}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function MessageField() {
  return (
    <label>
      Message
      <textarea name="Message" rows={4} />
    </label>
  );
}
