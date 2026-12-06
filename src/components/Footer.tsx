import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-20 w-full border-t border-[var(--hairline)] py-10">
      <div className="container flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-[14px] text-ink-secondary">
          © {currentYear} Mainak Malay Saha
        </p>
        <p className="mono-meta">Backend · Applied AI · Production systems</p>
      </div>
    </footer>
  );
};

export default Footer;
