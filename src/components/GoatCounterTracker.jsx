import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../config/site';

function getGoatCounterCode() {
  const envCode = import.meta.env.VITE_GOATCOUNTER_CODE;
  const raw = (envCode || siteConfig.goatcounterCode || '').trim();
  return raw.replace(/^https?:\/\//, '').replace(/\.goatcounter\.com.*$/, '');
}

export default function GoatCounterTracker() {
  const { pathname, search } = useLocation();
  const initialMountRef = useRef(true);
  const code = getGoatCounterCode();

  useEffect(() => {
    if (!code) return;

    const existing = document.getElementById('goatcounter-script');
    if (existing) return;

    const script = document.createElement('script');
    script.id = 'goatcounter-script';
    script.async = true;
    script.src = 'https://gc.zgo.at/count.js';
    script.setAttribute(
      'data-goatcounter',
      `https://${code}.goatcounter.com/count`,
    );
    document.head.appendChild(script);
  }, [code]);

  useEffect(() => {
    if (!code) return;

    if (initialMountRef.current) {
      initialMountRef.current = false;
      return;
    }

    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const fullPath = `${base}${pathname}${search}`;

    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({
        path: fullPath || '/',
      });
    }
  }, [code, pathname, search]);

  return null;
}
