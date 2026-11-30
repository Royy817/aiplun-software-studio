'use client';

import { useEffect, useState } from 'react';
import { readAttribution } from '../../lib/ai-partner.mjs';

export default function PartnerPlanLink({ href, className, children }) {
  const [attribution, setAttribution] = useState(null);
  useEffect(() => {
    setAttribution(readAttribution(new URLSearchParams(window.location.search)));
  }, []);

  let destination = href;
  if (attribution && Object.keys(attribution).length) {
    const [pathAndQuery, hash] = href.split('#');
    const [path, query] = pathAndQuery.split('?');
    const params = new URLSearchParams(query);
    Object.entries(attribution).forEach(([key, value]) => params.set(key, value));
    destination = path + '?' + params.toString() + (hash ? '#' + hash : '');
  }

  return <a href={destination} className={className}>{children}</a>;
}
