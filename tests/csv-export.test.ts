import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { guessMapping, mapCsvRows, parseCsv } from "../lib/domain/csv";
import { exportFleetCsv, sanitiseSpreadsheetCell } from "../lib/domain/export";
import { emptyFleetState, type Vehicle } from "../lib/domain/types";

const vehicle: Vehicle = {
  id: "v1",
  identifier: "VAN-1",
  registration: "ABC123",
  makeModel: "Panel van",
  year: 2021,
  odometer: 80000,
  odometerUnit: "km",
  currency: "GBP",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("csv import", () => {
  it("parses quoted cells and maps known vehicles", () => {
    const parsed = parseCsv(
      'date,vehicle,description,category,cost,downtimeDays\n2026-03-01,VAN-1,"Pads, front",brakes,240,1\n',
    );
    const mapping = guessMapping(parsed.headers);
    const result = mapCsvRows(parsed, mapping, [vehicle], []);
    assert.equal(result.issues.length, 0);
    assert.equal(result.valid[0].description, "Pads, front");
    assert.equal(result.valid[0].vehicleId, "v1");
  });

  it("flags unknown vehicles and invalid dates", () => {
    const parsed = parseCsv(
      "date,vehicle,description,category,cost\n03/01/2026,MISSING,Service,service,90\n",
    );
    const result = mapCsvRows(parsed, guessMapping(parsed.headers), [vehicle], []);
    assert.equal(result.valid.length, 0);
    assert.equal(result.issues.length, 1);
  });
});

describe("export safety", () => {
  it("neutralises spreadsheet formulas", () => {
    assert.equal(sanitiseSpreadsheetCell("=CMD()"), "'=CMD()");
    const csv = exportFleetCsv({
      ...emptyFleetState(),
      vehicles: [vehicle],
      records: [
        {
          id: "r1",
          vehicleId: "v1",
          date: "2026-03-01",
          description: "=1+1",
          category: "other",
          cost: 10,
          currency: "GBP",
          breakdown: false,
          source: { type: "manual" },
          createdAt: "2026-03-01T00:00:00.000Z",
          updatedAt: "2026-03-01T00:00:00.000Z",
        },
      ],
    });
    assert.match(csv, /'=1\+1/);
  });
});
