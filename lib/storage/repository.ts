import type { FleetState } from "@/lib/domain/types";

export interface FleetRepository {
  load(): FleetState;
  save(state: FleetState): void;
  clear(): void;
}
