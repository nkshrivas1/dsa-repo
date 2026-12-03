import { ElementHighlight } from '../../types/visualization';

export interface StudioPalette {
  color: string;
  accent: string;
  text: string;
  label: string;
}

export function getStudioStyle(h: ElementHighlight, isDark: boolean): StudioPalette {
  switch (h) {
    case 'active':
      return { color: '#2563eb', accent: '#1d4ed8', text: '#ffffff', label: 'Active' };
    case 'compare':
      return { color: '#d97706', accent: '#b45309', text: '#ffffff', label: 'Comparing' };
    case 'swap':
      return { color: '#e11d48', accent: '#be123c', text: '#ffffff', label: 'Swapping' };
    case 'sorted':
      return { color: '#059669', accent: '#047857', text: '#ffffff', label: 'Sorted / Visited' };
    case 'found':
      return { color: '#10b981', accent: '#059669', text: '#ffffff', label: 'Found' };
    case 'pivot':
      return { color: '#7c3aed', accent: '#6d28d9', text: '#ffffff', label: 'Pivot / Root' };
    case 'eliminated':
      return isDark
        ? { color: '#272c36', accent: '#1f242d', text: '#6b7280', label: 'Eliminated' }
        : { color: '#e2e8f0', accent: '#cbd5e1', text: '#94a3b8', label: 'Eliminated' };
    case 'new':
      return { color: '#0284c7', accent: '#0369a1', text: '#ffffff', label: 'Inserted' };
    case 'deleted':
      return { color: '#dc2626', accent: '#b91c1c', text: '#ffffff', label: 'Deleting' };
    case 'warning':
      return { color: '#ea580c', accent: '#c2410c', text: '#ffffff', label: 'Collision / Alert' };
    default:
      return isDark
        ? { color: '#2b3240', accent: '#3b4252', text: '#f3f4f6', label: 'Default' }
        : { color: '#ffffff', accent: '#cbd5e1', text: '#111827', label: 'Default' };
  }
}

export function getHighlightStyle(h: ElementHighlight) {
  const s = getStudioStyle(h, true);
  return { hex: s.color, emissive: s.accent, label: s.label };
}
