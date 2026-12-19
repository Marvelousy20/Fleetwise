"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { defaultDecision } from "@/lib/domain/calculations";
import { createId, nowIso } from "@/lib/domain/ids";
import {
  emptyFleetState,
  type DecisionAssumptions,
  type FleetState,
  type PlannerSettings,
  type RepairRecord,
  type Vehicle,
} from "@/lib/domain/types";
import { useHydrated } from "@/components/planner/use-hydrated";
import { createSessionRepository } from "@/lib/storage/session-repository";

type FleetContextValue = {
  ready: boolean;
  state: FleetState;
  addVehicle: (input: Omit<Vehicle, "id" | "createdAt" | "updatedAt">) => Vehicle;
  updateVehicle: (id: string, input: Omit<Vehicle, "id" | "createdAt" | "updatedAt">) => void;
  removeVehicle: (id: string) => void;
  addRecord: (input: Omit<RepairRecord, "id" | "createdAt" | "updatedAt">) => void;
  addRecords: (records: RepairRecord[]) => void;
  updateRecord: (id: string, patch: Partial<RepairRecord>) => void;
  removeRecord: (id: string) => void;
  saveDecision: (decision: DecisionAssumptions) => void;
  updateSettings: (settings: PlannerSettings) => void;
  replaceState: (state: FleetState) => void;
  reset: () => void;
};

const FleetContext = createContext<FleetContextValue | null>(null);

const serverSnapshot: FleetState = emptyFleetState();
let snapshot: FleetState = serverSnapshot;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function hydrateFromSession() {
  if (hydrated || typeof window === "undefined") return;
  snapshot = createSessionRepository().load();
  hydrated = true;
  emit();
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return serverSnapshot;
}

function subscribeMounted() {
  return () => {};
}

function getMountedSnapshot() {
  return true;
}

function getServerMountedSnapshot() {
  return false;
}

function persist(next: FleetState) {
  snapshot = next;
  hydrated = true;
  if (typeof window !== "undefined") createSessionRepository().save(next);
  emit();
}

export function FleetProvider({ children }: { children: ReactNode }) {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const mounted = useSyncExternalStore(subscribeMounted, getMountedSnapshot, getServerMountedSnapshot);
  const state = mounted ? stored : serverSnapshot;
  const ready = mounted && hydrated;

  useEffect(() => {
    hydrateFromSession();
  }, []);

  const addVehicle = useCallback((input: Omit<Vehicle, "id" | "createdAt" | "updatedAt">) => {
    const timestamp = nowIso();
    const vehicle: Vehicle = { ...input, id: createId("veh"), createdAt: timestamp, updatedAt: timestamp };
    persist({ ...snapshot, vehicles: [...snapshot.vehicles, vehicle] });
    return vehicle;
  }, []);

  const value = useMemo<FleetContextValue>(
    () => ({
      ready,
      state,
      addVehicle,
      updateVehicle(id, input) {
        persist({
          ...snapshot,
          vehicles: snapshot.vehicles.map((vehicle) =>
            vehicle.id === id ? { ...vehicle, ...input, updatedAt: nowIso() } : vehicle,
          ),
        });
      },
      removeVehicle(id) {
        persist({
          ...snapshot,
          vehicles: snapshot.vehicles.filter((vehicle) => vehicle.id !== id),
          records: snapshot.records.filter((record) => record.vehicleId !== id),
          decisions: snapshot.decisions.filter((decision) => decision.vehicleId !== id),
        });
      },
      addRecord(input) {
        const timestamp = nowIso();
        persist({
          ...snapshot,
          records: [
            ...snapshot.records,
            { ...input, id: createId("rec"), createdAt: timestamp, updatedAt: timestamp },
          ],
        });
      },
      addRecords(records) {
        persist({ ...snapshot, records: [...snapshot.records, ...records] });
      },
      updateRecord(id, patch) {
        persist({
          ...snapshot,
          records: snapshot.records.map((record) =>
            record.id === id ? { ...record, ...patch, updatedAt: nowIso() } : record,
          ),
        });
      },
      removeRecord(id) {
        persist({
          ...snapshot,
          records: snapshot.records.filter((record) => record.id !== id),
        });
      },
      saveDecision(decision) {
        const exists = snapshot.decisions.some((item) => item.vehicleId === decision.vehicleId);
        persist({
          ...snapshot,
          decisions: exists
            ? snapshot.decisions.map((item) => (item.vehicleId === decision.vehicleId ? decision : item))
            : [...snapshot.decisions, decision],
        });
      },
      updateSettings(settings) {
        persist({ ...snapshot, settings });
      },
      replaceState(next) {
        persist(next);
      },
      reset() {
        if (typeof window !== "undefined") createSessionRepository().clear();
        persist(emptyFleetState());
      },
    }),
    [addVehicle, ready, state],
  );

  return <FleetContext.Provider value={value}>{children}</FleetContext.Provider>;
}

export function useFleet() {
  const context = useContext(FleetContext);
  const hydrated = useHydrated();
  if (!context) throw new Error("useFleet must be used within FleetProvider");
  if (!hydrated) {
    return { ...context, ready: false, state: serverSnapshot };
  }
  return context;
}

export function useDecision(vehicleId: string): DecisionAssumptions {
  const { state } = useFleet();
  return state.decisions.find((item) => item.vehicleId === vehicleId) ?? defaultDecision(vehicleId);
}
