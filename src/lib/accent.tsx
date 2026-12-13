import { useEffect, type ReactNode } from 'react';
import { supabase } from '@/lib/supabase';

const HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function isValidHex(value: string): boolean {
  return HEX_RE.test(value.trim());
}

// Applies the saved accent to both themes; removing the property falls back
// to the per-theme defaults in index.css.
export function applyAccent(hex: string | null | undefined): void {
  const root = document.documentElement;
  const trimmed = hex?.trim();
  if (trimmed && isValidHex(trimmed)) {
    root.style.setProperty('--accent-base', trimmed);
  } else {
    root.style.removeProperty('--accent-base');
  }
}

export function AccentProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from('settings')
        .select('value')
        .eq('key', 'theme_accent')
        .maybeSingle();
      if (!cancelled && data) applyAccent((data as { value: string }).value);
    })();
    return () => { cancelled = true; };
  }, []);

  return <>{children}</>;
}
