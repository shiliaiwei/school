type IconName = "question" | "form" | "check" | "school" | "calendar" | "pin";

export function QuickIcon({ name }: { name: IconName }) {
  const common = { viewBox: "0 0 24 24", "aria-hidden": true } as const;
  switch (name) {
    case "question":
      return (<svg {...common}><circle cx="12" cy="12" r="10" fill="#000" /><path d="M9.6 9.4a2.6 2.6 0 1 1 3.5 2.4c-.8.3-1.1.8-1.1 1.7" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="17.2" r="1.3" fill="#fff" /></svg>);
    case "form":
      return (<svg {...common}><rect x="4" y="2.5" width="16" height="19" rx="2.5" fill="#000" /><path d="M8 8h8M8 12h8M8 16h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>);
    case "check":
      return (<svg {...common}><path d="M5 2.5h9L19.5 8v13.5H5z" fill="#000" /><path d="m8.5 14.5 2.4 2.4 4.6-4.9" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>);
    case "school":
      return (<svg {...common}><path d="M12 2.8 22 9.2h-2.4V21H4.4V9.2H2z" fill="#000" /><path d="M9.8 21v-5.6h4.4V21z" fill="#fff" /><circle cx="12" cy="10.8" r="1.7" fill="#fff" /></svg>);
    case "calendar":
      return (<svg {...common}><rect x="3" y="4.5" width="18" height="17" rx="2.5" fill="#000" /><path d="M3 9.5h18" stroke="#fff" strokeWidth="2" /><path d="M7.5 2.8v3.4M16.5 2.8v3.4" stroke="#000" strokeWidth="2.6" strokeLinecap="round" /><circle cx="8" cy="14" r="1.4" fill="#fff" /><circle cx="12" cy="14" r="1.4" fill="#fff" /><circle cx="16" cy="14" r="1.4" fill="#fff" /></svg>);
    case "pin":
      return (<svg {...common}><path d="M12 22s-7.5-6.4-7.5-11.6A7.5 7.5 0 0 1 12 2.8a7.5 7.5 0 0 1 7.5 7.6C19.5 15.6 12 22 12 22z" fill="#000" /><circle cx="12" cy="10.2" r="2.9" fill="#fff" /></svg>);
  }
}

export function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="17" rx="2.5" fill="#000" />
      <path d="M3 9.5h18" stroke="#fff" strokeWidth="2" />
      <path d="M7.5 2.8v3.4M16.5 2.8v3.4" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="8" cy="14" r="1.4" fill="#fff" /><circle cx="12" cy="14" r="1.4" fill="#fff" /><circle cx="16" cy="14" r="1.4" fill="#fff" />
    </svg>
  );
}
