import React from 'react';

export function ReactLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill="none">
      <circle cx="0" cy="0" r="2.05" fill="#00D8FE"/>
      <g stroke="#00D8FE" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  );
}

export function JavaScriptLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="2" fill="#F7DF1E"/>
      <path d="M7 16.5c.5.8 1.4 1.3 2.5 1.3 1.4 0 2.2-.8 2.2-2v-6.3h-2v6.3c0 .5-.3.8-.8.8-.4 0-.8-.3-1-.6l-.9.5zm7.3-1c.6.9 1.6 1.5 2.8 1.5 1.2 0 2-.6 2-1.5 0-1-.8-1.4-2.1-1.9-1.6-.6-2.6-1.3-2.6-2.7 0-1.4 1.1-2.4 2.6-2.4 1.1 0 2 .5 2.6 1.4l-.9.6c-.4-.6-1-1-1.7-1-.8 0-1.4.5-1.4 1.2 0 .8.6 1.2 1.8 1.7 1.8.7 2.9 1.4 2.9 2.9 0 1.6-1.2 2.6-2.9 2.6-1.5 0-2.5-.7-3.2-1.8l.9-.6z" fill="#000000"/>
    </svg>
  );
}

export function GoLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M1.5 11.5h6.2a3.8 3.8 0 1 1-3.8-3.8c1 0 1.9.4 2.6 1l1.5-1.5A5.8 5.8 0 1 0 9.7 13.5H3.5v-2h-2zm13.3-3.8a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6zm0 9.6a3.8 3.8 0 1 1 0-7.6 3.8 3.8 0 0 1 0 7.6z" fill="#00ADD8"/>
    </svg>
  );
}

export function NodeLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" fill="#339933"/>
      <path d="M12 4.5l6.5 3.75v7.5L12 19.5l-6.5-3.75v-7.5L12 4.5z" fill="#FFFFFF"/>
      <path d="M12 6.5l4.76 2.75v5.5L12 17.5l-4.76-2.75v-5.5L12 6.5z" fill="#339933"/>
    </svg>
  );
}

export function ExpressLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="3" fill="#111111"/>
      <text x="12" y="15" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="8.5">ex</text>
    </svg>
  );
}

export function TailwindLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 6c-3.3 0-5.3 1.7-6 5 1.3-1.7 2.8-2.3 4.5-1.9.9.2 1.6.9 2.3 1.7 1.2 1.2 2.6 2.6 5.2 2.6 3.3 0 5.3-1.7 6-5-1.3 1.7-2.8 2.3-4.5 1.9-.9-.2-1.6-.9-2.3-1.7-1.2-1.3-2.6-2.6-5.2-2.6zm-6 6c-3.3 0-5.3 1.7-6 5 1.3-1.7 2.8-2.3 4.5-1.9.9.2 1.6.9 2.3 1.7 1.2 1.2 2.6 2.6 5.2 2.6 3.3 0 5.3-1.7 6-5-1.3 1.7-2.8 2.3-4.5 1.9-.9-.2-1.6-.9-2.3-1.7-1.2-1.3-2.6-2.6-5.2-2.6z" fill="#06B6D4"/>
    </svg>
  );
}

export function PostgresLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.5c-3.5 0-5-2-5-4 0-1.8 1.2-3.3 3-3.8V8.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v2.2c1.8.5 3 2 3 3.8 0 2-1.5 4-4 4z" fill="#4169E1"/>
      <circle cx="10" cy="11" r="1.2" fill="#FFFFFF"/>
      <circle cx="14" cy="11" r="1.2" fill="#FFFFFF"/>
    </svg>
  );
}

export function MySqlLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M22 13.5c-.8-.5-1.8-.8-2.8-.8-.5-1.8-1.8-3.3-3.5-4.2-2-.9-4.2-1-6.2-.2-1.8.7-3.2 2.1-4 3.9C4.5 12.5 3.3 13 2 13.5c1.2 1 2.8 1.6 4.4 1.6 2.5 0 4.8-1.1 6.3-3 .8.8 1.8 1.4 3 1.7 1.3.3 2.6.2 3.8-.4 1.2.6 2.5.6 3.7.1z" fill="#00758F"/>
      <circle cx="16.5" cy="10" r="1" fill="#F29111"/>
    </svg>
  );
}

export function RedisLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 7l10 5 10-5-10-5zm0 8l-8.5-4.25L12 4.5l8.5 1.25L12 10z" fill="#DC382D"/>
      <path d="M2 12l10 5 10-5-10-5-10 5z" fill="#A41E11"/>
      <path d="M2 17l10 5 10-5-10-5-10 5z" fill="#7A140A"/>
    </svg>
  );
}

export function RabbitMqLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#FF6600"/>
      <path d="M8 6c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2H8zm3 3c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm4 5H9v-1h6v1z" fill="#FFFFFF"/>
      <circle cx="9.5" cy="9.5" r="1.5" fill="#111111"/>
      <circle cx="14.5" cy="9.5" r="1.5" fill="#111111"/>
    </svg>
  );
}

export function AwsLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="3" fill="#232F3E"/>
      <path d="M6 10l2-4h1.5l2 4H10l-.4-1H7.4l-.4 1H6zm1.8-2h1.4L8.5 6.7 7.8 8zM12 10V6h1.5v4H12zm3 0V6h1.5v2.8L18 6h1.8l-2 2.5 2.2 3.5h-1.8L16.7 9.8V12H15V10z" fill="#FF9900"/>
      <path d="M5.5 15.5c4 2.5 9 2.5 13 0l-.5-.8c-3.6 2.2-8 2.2-11.6 0l-.9.8z" fill="#FF9900"/>
    </svg>
  );
}

export function GitLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M21.6 10.7L13.3 2.4a1.8 1.8 0 0 0-2.6 0L8.4 4.7l3.3 3.3a2.1 2.1 0 0 1 2.7 2.7l3.2 3.2a2.1 2.1 0 1 1-1.3 1.3l-3-3v4.6a2.1 2.1 0 1 1-1.8 0V11a2.1 2.1 0 0 1-1.1-1.8L7.1 5.9 2.4 10.7a1.8 1.8 0 0 0 0 2.6l8.3 8.3a1.8 1.8 0 0 0 2.6 0l8.3-8.3a1.8 1.8 0 0 0 0-2.6z" fill="#F05032"/>
    </svg>
  );
}

export function DockerLogo({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M3 13h18c-.4 4-3.5 7-7.5 7-3.5 0-6.4-2.4-7.2-5.7L3 13zm1-2h2.5V8.5H4V11zm3.5 0H10V8.5H7.5V11zm3.5 0h2.5V8.5H11V11zm3.5 0H17V8.5h-2.5V11zM7.5 7.5H10V5H7.5v2.5zm3.5 0h2.5V5H11v2.5zm3.5 0H17V5h-2.5v2.5z" fill="#2496ED"/>
    </svg>
  );
}
