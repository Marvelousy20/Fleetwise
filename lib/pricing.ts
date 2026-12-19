export const pricing = {
  currency: "USD",
  perVehicleMonthly: 5,
  minimumMonthly: 25,
} as const;

export function monthlyPrice(vehicleCount: number): {
  vehicles: number;
  billedVehicles: number;
  total: number;
  minimumApplied: boolean;
} {
  const vehicles = Number.isFinite(vehicleCount)
    ? Math.max(0, Math.floor(vehicleCount))
    : 0;
  const raw = vehicles * pricing.perVehicleMonthly;
  const minimumApplied = vehicles > 0 && raw < pricing.minimumMonthly;
  const total = vehicles === 0 ? 0 : Math.max(raw, pricing.minimumMonthly);
  const billedVehicles = minimumApplied
    ? Math.ceil(pricing.minimumMonthly / pricing.perVehicleMonthly)
    : vehicles;

  return { vehicles, billedVehicles, total, minimumApplied };
}
