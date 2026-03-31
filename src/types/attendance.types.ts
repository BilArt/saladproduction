import type { Employee } from "./employee.types";
import type { EmployeeStatus } from "./employee.types";

export interface EmployeeWorkShift {
  id: number;
  worker: Employee;
  status: EmployeeStatus;

  clockIn: Date;
  clockOut?: Date;

  breaks: {
    start: Date;
    end?: Date;
  }[];

  totalWorkHours: number;
}
