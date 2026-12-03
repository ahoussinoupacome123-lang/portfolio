/**
 * Brand marks. lucide-react v1 removed brand icons, so GitHub and LinkedIn
 * are inlined here as plain SVG paths and used only to link to those services.
 */
type Props = React.SVGProps<SVGSVGElement>;

export function GithubIcon({ className, ...rest }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...rest}>
      <path d="M12 .5C5.73.5.9 5.48.9 11.95c0 5.05 3.29 9.33 7.86 10.84.58.1.79-.26.79-.57 0-.28-.01-1.03-.02-2.02-3.2.71-3.88-1.58-3.88-1.58-.52-1.37-1.28-1.73-1.28-1.73-1.05-.74.08-.73.08-.73 1.16.08 1.77 1.23 1.77 1.23 1.03 1.82 2.7 1.3 3.36.99.1-.77.4-1.3.73-1.6-2.56-.3-5.25-1.32-5.25-5.86 0-1.3.45-2.36 1.18-3.19-.12-.3-.51-1.51.11-3.15 0 0 .97-.32 3.18 1.22a10.8 10.8 0 0 1 5.8 0c2.2-1.54 3.17-1.22 3.17-1.22.63 1.64.24 2.85.12 3.15.74.83 1.18 1.89 1.18 3.19 0 4.55-2.7 5.55-5.27 5.85.42.37.79 1.1.79 2.22 0 1.6-.02 2.89-.02 3.28 0 .31.21.68.8.56 4.56-1.51 7.85-5.79 7.85-10.84C23.1 5.48 18.27.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ className, ...rest }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...rest}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
