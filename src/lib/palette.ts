/** Custom DOM event used to open the command palette from any button. */
export const OPEN_PALETTE_EVENT = "palette:open";

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}
