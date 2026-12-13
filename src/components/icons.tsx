type P = { className?: string };
const base = (cls?: string) => ({
  className: cls ?? "h-5 w-5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
});
export const IconSearch = ({ className }: P) => (
  <svg {...base(className)}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4-4" /></svg>
);
export const IconUser = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5" /></svg>
);
export const IconBag = ({ className }: P) => (
  <svg {...base(className)}><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
);
export const IconMenu = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 8h16M4 16h16" /></svg>
);
export const IconClose = ({ className }: P) => (
  <svg {...base(className)}><path d="m6 6 12 12M18 6 6 18" /></svg>
);
export const IconCheck = ({ className }: P) => (
  <svg {...base(className)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const IconPhone = ({ className }: P) => (
  <svg {...base(className)}><path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z" /></svg>
);
export const IconTruck = ({ className }: P) => (
  <svg {...base(className)}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.5" /><circle cx="17" cy="17.5" r="1.5" /></svg>
);
export const IconRepeat = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 12a8 8 0 0 1 14-5.3M20 4v4h-4" /></svg>
);
export const IconWrench = ({ className }: P) => (
  <svg {...base(className)}><path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2 2 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2Z" /></svg>
);
export const IconBox = ({ className }: P) => (
  <svg {...base(className)}><path d="m4 7.5 8-4 8 4v9l-8 4-8-4v-9Z" /><path d="m4 7.5 8 4 8-4M12 11.5v9" /></svg>
);
export const IconChair = ({ className }: P) => (
  <svg {...base(className)}><path d="M6 4v8h9l3 4M6 12l-1 8M15 16v4M9 16h9" /></svg>
);
