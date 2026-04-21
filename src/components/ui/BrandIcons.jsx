// Minimal inline brand icons. Lucide v1 removed brand icons for trademark
// reasons, so we ship our own tiny set here.

export function IconTwitter({ size = 16, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M18.9 3H22l-7.2 8.2L23 21h-6.6l-5.2-6.3L5.2 21H2l7.7-8.8L1.5 3h6.7l4.7 5.8L18.9 3Zm-1.1 16.2h1.9L6.3 4.7H4.3L17.8 19.2Z" />
    </svg>
  );
}

export function IconGithub({ size = 16, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.4-3.88-1.4-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.09 1.78 1.2 1.78 1.2 1.05 1.8 2.76 1.28 3.43.98.1-.76.41-1.28.75-1.57-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.67.42.36.8 1.08.8 2.18v3.23c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function IconInstagram({ size = 16, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconYoutube({ size = 16, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M23.5 7.3c-.3-1.1-1.1-2-2.3-2.3C19 4.5 12 4.5 12 4.5s-7 0-9.2.5c-1.2.3-2 1.2-2.3 2.3C0 9.5 0 12 0 12s0 2.5.5 4.7c.3 1.1 1.1 2 2.3 2.3 2.2.5 9.2.5 9.2.5s7 0 9.2-.5c1.2-.3 2-1.2 2.3-2.3.5-2.2.5-4.7.5-4.7s0-2.5-.5-4.7ZM9.8 15.7V8.3l6.1 3.7-6.1 3.7Z" />
    </svg>
  );
}
