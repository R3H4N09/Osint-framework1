// One 24px grid, one stroke weight. Each category symbol shows what you examine there.
const paths = {
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21M7.5 10.5a3 3 0 0 1 3-3" /></>,
  news: <><path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-3 1.7" /><path d="M7 9h7M7 12.5h7M7 16h4" /></>,
  safety: <><path d="M12 3 5 6v5c0 4.6 2.9 8.1 7 10 4.1-1.9 7-5.4 7-10V6z" /><circle cx="12" cy="10" r="2" /><path d="M8.8 16c.6-1.8 1.8-2.6 3.2-2.6s2.6.8 3.2 2.6" /></>,
  domain: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 3.6 5.6 3.6 9S14.600 18.400 12 21c-2.6-2.6-3.600-5.600-3.600-9S9.400 5.600 12 3" /></>,
  network: <><rect x="9" y="3" width="6" height="5" rx="1.5" /><rect x="3" y="16" width="6" height="5" rx="1.5" /><rect x="15" y="16" width="6" height="5" rx="1.5" /><path d="M12 8v4M6 16v-4h12v4" /></>,
  threat: <><path d="M10 14a4 4 0 0 0 5.7 0l2.8-2.8a4 4 0 0 0-5.7-5.7L11.500 6.800M14 10a4 4 0 0 0-5.700 0l-2.800 2.800a4 4 0 0 0 4 6.600" /><path d="M18 15v3.5M18 21.5v.01" /></>,
  media: <><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" /><path d="M7 12s1.8-3.5 5-3.500 5 3.500 5 3.500-1.800 3.500-5 3.500S7 12 7 12" /><circle cx="12" cy="12" r="1.2" /></>,
  geo: <><path d="M12 14s5-4.300 5-7.500a5 5 0 0 0-10 0c0 3.200 5 7.500 5 7.500z" /><circle cx="12" cy="6.5" r="1.6" /><path d="M7 14.500 3 17l9 4 9-4-4-2.500" /></>,
  archive: <><path d="M4.5 9A8 8 0 1 1 4 13" /><path d="M3.500 4.500v5h5M12 8v4.500l3 2" /></>,
  records: <><path d="m3 9 9-5 9 5zM5 20h14M3.500 22h17" /><path d="M6.500 11v7M10 11v7M14 11v7M17.500 11v7" /></>,
  analysis: <><circle cx="6" cy="7" r="2.500" /><circle cx="18" cy="5" r="2" /><circle cx="14" cy="17" r="3" /><path d="m8.500 6.700 7.500-1.400M7.500 9l4.800 5.900M17.500 7l-2.500 7.200" /></>,
  star: <path d="m12 3.500 2.600 5.300 5.900.900-4.300 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.300-4.100 5.900-.900z" />,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2.500" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  open: <path d="M14 4h6v6M20 4l-9 9M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  access: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="7.500" r="1" /><path d="M7.500 10.500 12 11.500l4.500-1M12 11.500V14l-2 4M12 14l2 4" /></>,
};

export function Icon({ name, size = 20, className = '' }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
