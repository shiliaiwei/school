"use client";

import type { FormEvent, ReactNode } from "react";
import { site } from "@/data/site";

export function MailForm({ subject, submitLabel, note, title, text, children }: { subject: string; submitLabel: string; note: string; title?: string; text?: string; children: ReactNode }) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines: string[] = [];
    data.forEach((value, key) => lines.push(`${key}: ${String(value)}`));
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  return (
    <form className="mail-form" onSubmit={onSubmit}>
      {title ? <div className="form-head"><small>SNP International School</small><h3>{title}</h3>{text ? <p>{text}</p> : null}</div> : null}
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
      <input name={name} type={type} required={required} placeholder={label} autoComplete={type === "tel" ? "tel" : "name"} />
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
      <textarea name="Message" rows={4} placeholder="How can we help?" />
    </label>
  );
}
