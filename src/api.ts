import type { Department, Employee } from "./types";


const API_URL = "http://localhost:8000";

export async function getDepartments(): Promise<Department[]> {
  const res = await fetch(`${API_URL}/departments`);
  if (!res.ok) throw new Error("Failed to load departments");
  return res.json();
}

export async function getEmployeesByDepartment(
  deptId: number
): Promise<Employee[]> {
  const res = await fetch(
    `${API_URL}/departments/${deptId}/employees`
  );
  if (!res.ok) throw new Error("Failed to load employees");
  return res.json();
}
