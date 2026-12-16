import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowRight(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M3.5 10h12.5M11.5 5.5 16 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={16}
      height={16}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5.5 14.5 14.5 5.5M7 5.5h7.5V13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M10 2.2a7.6 7.6 0 0 0-6.5 11.5L2.5 17.8l4.2-1.1A7.6 7.6 0 1 0 10 2.2Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M7.3 6.1c.2-.1.4 0 .5.2l.7 1.5c.1.2.1.4 0 .6l-.5.6c-.1.2-.1.3 0 .5.4.7 1.1 1.4 1.8 1.8.2.1.4.1.5-.1l.5-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .6-.4 1.3-1 1.6-.4.2-.9.2-1.4.1-.8-.1-2.3-.7-3.6-1.8-1.2-1.1-1.8-2.4-2-3.1-.2-.7 0-1.4.3-1.8.2-.3.5-.5.8-.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M10 17.2s5-4.2 5-8.2a5 5 0 1 0-10 0c0 4 5 8.2 5 8.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="9" r="1.8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10 6.2V10l2.5 1.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="2.8"
        y="4.8"
        width="14.4"
        height="10.4"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="m3.8 6 6.2 4.5L16.2 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="3.2"
        y="3.2"
        width="13.6"
        height="13.6"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="10" r="3.1" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="14.3" cy="5.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M3.5 6.5h13M3.5 13.5h9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="m5 5 10 10M15 5 5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
