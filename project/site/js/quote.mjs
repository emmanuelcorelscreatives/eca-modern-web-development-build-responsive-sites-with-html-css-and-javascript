const BOOKING_FEE_CENTS = 2500;
const HOURLY_RATE_CENTS = 4000;
const RUSH_FEE_CENTS = 3000;

export function estimateQuote(request) {
  if (request === null || typeof request !== 'object' || Array.isArray(request)) {
    return { ok: false, errorCode: 'INVALID_REQUEST' };
  }

  const { hours, turnaround } = request;
  if (!Number.isInteger(hours) || hours < 1 || hours > 8) {
    return { ok: false, errorCode: 'INVALID_HOURS' };
  }
  if (turnaround !== 'standard' && turnaround !== 'rush') {
    return { ok: false, errorCode: 'INVALID_TURNAROUND' };
  }

  const laborCents = hours * HOURLY_RATE_CENTS;
  const subtotalCents = BOOKING_FEE_CENTS + laborCents;
  const discountCents = hours >= 4 ? laborCents / 10 : 0;
  const rushFeeCents = turnaround === 'rush' ? RUSH_FEE_CENTS : 0;
  const totalCents = subtotalCents - discountCents + rushFeeCents;

  return {
    ok: true,
    currency: 'USD',
    bookingFeeCents: BOOKING_FEE_CENTS,
    laborCents,
    subtotalCents,
    discountCents,
    rushFeeCents,
    totalCents,
  };
}
