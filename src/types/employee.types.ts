export interface Employee {
  id: number;
  name: string;
  surname: string;
  birthday: Date;
}

export type EmployeeStatus = "at-work" | "on-break" | "finished" | "absent";
