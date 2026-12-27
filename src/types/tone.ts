/**
 * Семантический тон статуса/акцента: `variant` отвечает за форму, `tone` — за смысл.
 * `muted` — нейтральный приглушённый статус.
 */
export type Tone = 'muted' | 'info' | 'success' | 'warning' | 'error';

/** Единый семантический тон Altum v3.0 (цвет пигмента). */
export type AltumTone = 'neutral' | 'brand' | 'success' | 'info' | 'warning' | 'danger';

/** Единая поверхность Altum v3.0 (как цвет ложится на подложку). */
export type AltumAppearance = 'solid' | 'soft' | 'outline' | 'ghost';
