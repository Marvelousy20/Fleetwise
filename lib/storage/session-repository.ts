import { brand } from "@/lib/brand";
import { emptyFleetState, type FleetState } from "@/lib/domain/types";
import type { FleetRepository } from "@/lib/storage/repository";

function isFleetState(value: unknown): value is FleetState {
  if (!value || typeof value !== "object") return false;
  const candidate = value as FleetState;
  return (
    Array.isArray(candidate.vehicles) &&
    Array.isArray(candidate.records) &&
    Array.isArray(candidate.decisions) &&
    !!candidate.settings
  );
}

export function createSessionRepository(
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem"> = sessionStorage,
): FleetRepository {
  return {
    load() {
      try {
        const raw = storage.getItem(brand.storageKey) ?? storage.getItem(brand.legacyStorageKey);
        if (!raw) return emptyFleetState();
        const parsed = JSON.parse(raw) as unknown;
        return isFleetState(parsed) ? parsed : emptyFleetState();
      } catch {
        return emptyFleetState();
      }
    },
    save(state) {
      storage.setItem(brand.storageKey, JSON.stringify(state));
      storage.removeItem(brand.legacyStorageKey);
    },
    clear() {
      storage.removeItem(brand.storageKey);
      storage.removeItem(brand.legacyStorageKey);
    },
  };
}

export function createMemoryRepository(initial = emptyFleetState()): FleetRepository {
  let state = initial;
  return {
    load: () => state,
    save: (next) => {
      state = next;
    },
    clear: () => {
      state = emptyFleetState();
    },
  };
}
