import { calculateEstimate } from './estimate.mjs';

const design = calculateEstimate({ hours: 3, hourlyRate: 75, setupFee: 40 });
const maintenance = calculateEstimate({ hours: 2, hourlyRate: 50, setupFee: 40 });
const noSetup = calculateEstimate({ hours: 2, hourlyRate: 50, setupFee: 0 });
console.log({ design, maintenance, noSetup });
