// En los titulares, *texto* marca la parte que lleva la clase .gt.
export const hl = (s: string) => s.replace(/\*(.+?)\*/g, '<span class="gt">$1</span>');
