'use client';

import React from 'react';

export const TextureOverlay: React.FC = () => {
  return (
    <>
      {/* SVG Noise & Paper Grain Filter */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Halftone Dot Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[998] halftone-overlay" aria-hidden="true" />
    </>
  );
};
