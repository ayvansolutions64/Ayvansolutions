import { Instagram, Linkedin, Youtube } from 'lucide-react';
import type { SocialPlatformId } from '../lib/socials';

function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function RedditIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 14c0 2.76-3.13 5-7 5s-7-2.24-7-5 3.13-5 7-5 7 2.24 7 5z" />
      <path d="M5.6 10.7a2 2 0 1 0-1.1 3.3" />
      <path d="M18.4 10.7a2 2 0 1 1 1.1 3.3" />
      <path d="M12 9l1.4-4.5 3.6.8" />
      <circle cx="18.2" cy="5.5" r="1.2" />
      <circle cx="9.2" cy="13.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="13.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M9.2 16.2c.8.8 1.8 1.2 2.8 1.2s2-.4 2.8-1.2" />
    </svg>
  );
}

export function SocialIcon({
  id,
  className = '',
}: {
  id: SocialPlatformId;
  className?: string;
}) {
  switch (id) {
    case 'instagram':
      return <Instagram className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'youtube':
      return <Youtube className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'x':
      return <XIcon className={className} />;
    case 'reddit':
      return <RedditIcon className={className} />;
  }
}
