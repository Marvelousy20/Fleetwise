import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  aggregateSpend,
  compareDecision,
  observedDowntime,
  rankVehicles,
  repeatCategories,
  totalsByCurrency,
} from "../lib/domain/calculations";
import { monthlyPrice } from "../lib/pricing";
import type { DecisionAssumptions, RepairRecord, Vehicle } from "../lib/domain/types";

const vehicle: Vehicle = {
  id: "v1",
  identifier: "VAN-1",
  makeModel: "Panel van",
  year: 2020,
  odometer: 120000,
  odometerUnit: "km",
  currency: "USD",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

function record(partial: Partial<RepairRecord> & Pick<RepairRecord, "id" | "cost">): RepairRecord {
  return {
    vehicleId: "v1",
    date: "2026-02-01",
    description: "Repair",
    category: "brakes",
    currency: "USD",
    breakdown: false,
    source: { type: "manual" },
    createdAt: "2026-02-01T00:00:00.000Z",
    updatedAt: "2026-02-01T00:00:00.000Z",
    ...partial,
  };
}

describe("totals and downtime", () => {
  it("does not treat missing downtime as zero", () => {
    const result = observedDowntime([
      record({ id: "r1", cost: 100 }),
      record({ id: "r2", cost: 80, downtimeDays: 2 }),
    ]);
    assert.equal(result.days, 2);
    assert.equal(result.missingCount, 1);
  });

  it("keeps currencies separate until a conversion rate exists", () => {
    const records = [
      record({ id: "r1", cost: 100, currency: "USD" }),
      record({ id: "r2", cost: 50, currency: "EUR" }),
    ];
    assert.equal(totalsByCurrency(records).length, 2);
    const mixed = aggregateSpend(records, "USD", {});
    assert.equal(mixed.amount, undefined);
    assert.deepEqual(mixed.unconverted, ["EUR"]);
    const converted = aggregateSpend(records, "USD", { EUR_USD: 1.1 });
    assert.equal(converted.amount, 155);
  });

  it("detects repeat categories from entered records", () => {
    const repeats = repeatCategories([
      record({ id: "r1", cost: 10, category: "brakes" }),
      record({ id: "r2", cost: 12, category: "brakes" }),
      record({ id: "r3", cost: 8, category: "tyres" }),
    ]);
    assert.equal(repeats.length, 1);
    assert.equal(repeats[0].category, "brakes");
  });
});

describe("decision comparison", () => {
  it("separates cash, downtime and resale without double counting", () => {
    const assumptions: DecisionAssumptions = {
      vehicleId: "v1",
      horizonMonths: 12,
      keep: {
        repair: { low: 1000, high: 2000 },
        downtimeDays: { low: 2, high: 4 },
        downtimeCostPerDay: 100,
      },
      rotate: {
        remainingRepair: { low: 400, high: 600 },
        reassignmentCost: 150,
        downtimeDays: { low: 1, high: 1 },
        downtimeCostPerDay: 100,
      },
      replace: {
        purchasePrice: 20000,
        resaleProceeds: 5000,
        financingCosts: 800,
        downtimeDays: { low: 3, high: 3 },
        downtimeCostPerDay: 100,
      },
    };

    const result = compareDecision(assumptions, "USD", (value) => String(value));
    assert.equal(result.keep.cashLow, 1000);
    assert.equal(result.keep.downtimeCostLow, 200);
    assert.equal(result.keep.economicLow, 1200);
    assert.equal(result.replace.cashLow, 15800);
    assert.equal(result.replace.economicLow, 16100);
    assert.equal(result.rotate.cashLow, 550);
  });
});

describe("priorities and pricing", () => {
  it("ranks only vehicles with the selected recorded value", () => {
    const ranked = rankVehicles(
      [vehicle, { ...vehicle, id: "v2", identifier: "VAN-2" }],
      [record({ id: "r1", cost: 300 }), record({ id: "r2", vehicleId: "v2", cost: 90 })],
      "spend",
      {},
    );
    assert.equal(ranked[0].vehicle.id, "v1");
    assert.match(ranked[0].reason, /recorded maintenance spend/);
  });

  it("applies the monthly minimum", () => {
    assert.equal(monthlyPrice(3).total, 25);
    assert.equal(monthlyPrice(8).total, 40);
    assert.equal(monthlyPrice(0).total, 0);
  });
});
