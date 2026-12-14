import React from 'react';

export function PillBadge({
  tone = 'neutral',
  children,
}: {
  tone?: string;
  children: React.ReactNode;
}) {
  return <span className={`pill-badge ${tone}`}>{children}</span>;
}
