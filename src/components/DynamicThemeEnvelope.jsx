import React from 'react';
import Theme1BurgundyWax from './Theme1BurgundyWax';
import Theme2GoldScroll from './Theme2GoldScroll';

export default function DynamicThemeEnvelope({ isOpen, onOpen, data }) {
  const currentTheme = data?.theme || 'burgundy-wax';

  if (currentTheme === 'gold-scroll') {
    return <Theme2GoldScroll isOpen={isOpen} onOpen={onOpen} data={data} />;
  }

  // Default fallback to Theme 1: Burgundy Wax Envelope
  return <Theme1BurgundyWax isOpen={isOpen} onOpen={onOpen} data={data} />;
}
