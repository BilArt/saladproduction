import type { ClientSpecification } from "./clientSpecification.types";
import type { Employee } from "./employee.types";

type SessionStatus = "idle" | "running" | "pauses" | "completed";

export interface ProductSession {
  id: number;
  specification: ClientSpecification;
  team: Employee[];
  status: SessionStatus;

  startTime?: Date;
  endTime?: Date;
  totalPauseDuraionMinutes: number;

  producedQuantity: number;
}
