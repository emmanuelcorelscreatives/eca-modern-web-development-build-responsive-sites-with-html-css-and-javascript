export function estimatePages(pageCount) {
  if (!Number.isInteger(pageCount) || pageCount < 1) {
    throw new RangeError('pageCount must be a positive integer');
  }
  return 12000 + (pageCount - 1) * 3500;
}
