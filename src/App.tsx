import { useEffect, useState } from "react";
import type { Department, Employee } from "./types";
import {
  getDepartments,
  getEmployeesByDepartment
} from "./api";

function App() {
  const [departments, setDepartments] =
    useState<Department[]>([]);

  const [selectedDept, setSelectedDept] =
    useState<Department | null>(null);

  const [employees, setEmployees] =
    useState<Employee[]>([]);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDepartments()
      .then(setDepartments)
      .catch(e => setError(e.message));
  }, []);

  useEffect(() => {
    if (!selectedDept) return;

    getEmployeesByDepartment(selectedDept.id)
      .then(setEmployees)
      .catch(e => setError(e.message));
  }, [selectedDept]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Departments</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {departments.map(d => (
          <li key={d.id}>
            <button
              onClick={() => setSelectedDept(d)}
              style={{ marginRight: 10 }}
            >
              View
            </button>
            {d.name}
          </li>
        ))}
      </ul>

      {selectedDept && (
        <>
          <h2>
            Employees in {selectedDept.name}
          </h2>

          <ul>
            {employees.map(e => (
              <li key={e.id}>{e.name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
