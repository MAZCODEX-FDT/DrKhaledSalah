/**
 * Sends an event to Google Analytics when it is loaded (see Analytics.tsx). Safe to call anytime.
 * Meta gets page visits only: never send bookings, calls, WhatsApp taps or video plays to the Pixel.
 */
type W = Window & { gtag?: (...a: unknown[]) => void }
export function track(event: string, params: Record<string, unknown> = {}) {
  try { (window as W).gtag?.('event', event, params) } catch { /* ignore */ }
}
