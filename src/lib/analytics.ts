type AnalyticsEvent =
  | 'page_view'
  | 'vehicle_view'
  | 'filter_used'
  | 'favorite_toggled'
  | 'whatsapp_clicked'
  | 'call_clicked'
  | 'financing_simulated'
  | 'credit_application_started'
  | 'credit_application_submitted'
  | 'trade_in_started'
  | 'trade_in_submitted'
  | 'test_drive_started'
  | 'test_drive_booked'
  | 'reservation_started'
  | 'reservation_paid'
  | 'cart_added';

interface EventData {
  [key: string]: string | number | boolean | undefined;
}

export function trackEvent(eventName: AnalyticsEvent, eventData?: EventData) {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    data: {
      ...eventData,
      timestamp: new Date().toISOString(),
      url: window.location.href,
    },
  };

  // Google Analytics 4
  if (typeof (window as unknown as { gtag?: (a: string, b: string, c: object) => void }).gtag === 'function') {
    (window as unknown as { gtag: (a: string, b: string, c: object) => void }).gtag(
      'event',
      eventName,
      eventData || {}
    );
  }

  // Console en desarrollo
  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics]', payload);
  }

  // API para persistir (opcional)
  fetch('/api/analytics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(() => {});
}
