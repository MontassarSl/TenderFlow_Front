export type Tone = 'open' | 'draft' | 'closed' | 'award' | 'other';

/** Associe un libellé de statut à une couleur (par mots-clés, insensible à la casse). */
export function statusTone(label: string | null | undefined): Tone {
  const v = (label ?? '').toLowerCase();
  if (v.includes('open') || v.includes('publish') || v.includes('ongoing')) return 'open';
  if (v.includes('draft') || v.includes('prepar')) return 'draft';
  if (v.includes('clos') || v.includes('cancel') || v.includes('reject')) return 'closed';
  if (v.includes('award') || v.includes('won') || v.includes('signed')) return 'award';
  return 'other';
}

/** Un tender « actif » n'est ni clôturé ni attribué. */
export function isActiveTone(tone: Tone): boolean {
  return tone !== 'closed' && tone !== 'award';
}
