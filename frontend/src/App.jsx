import { useEffect, useState } from "react";
import { getEmployees, addEmployee, deleteByAgeRange, updateSalary } from "./api";
import "./App.css";

function Modal({ title, subtitle, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {subtitle && <p className="modal-sub">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}

function App() {
  const [employees, setEmployees] = useState([]);
  const [activeModal, setActiveModal] = useState(null); // "add" | "delete" | "salary" | null

  // Form states
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [salary, setSalary] = useState("");
  const [ageFrom, setAgeFrom] = useState("");
  const [ageTo, setAgeTo] = useState("");
  const [updateName, setUpdateName] = useState("");
  const [newSalary, setNewSalary] = useState("");

  const loadEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const closeModal = () => setActiveModal(null);

  const handleAdd = async (e) => {
    e.preventDefault();
    await addEmployee({ name, age: Number(age), salary: Number(salary) });
    setName(""); setAge(""); setSalary("");
    closeModal();
    loadEmployees();
  };

  const handleDeleteRange = async (e) => {
    e.preventDefault();
    await deleteByAgeRange(Number(ageFrom), Number(ageTo));
    setAgeFrom(""); setAgeTo("");
    closeModal();
    loadEmployees();
  };

  const handleUpdateSalary = async (e) => {
    e.preventDefault();
    await updateSalary(updateName, Number(newSalary));
    setUpdateName(""); setNewSalary("");
    closeModal();
    loadEmployees();
  };

  const totalEmployees = employees.length;
  const totalPayroll = employees.reduce((sum, e) => sum + e.salary, 0);
  const avgAge = totalEmployees
    ? Math.round(employees.reduce((sum, e) => sum + e.age, 0) / totalEmployees)
    : 0;

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">ES</div>
          <div className="brand-name">Employee System</div>
        </div>
        <div className="nav-item active">📊 Dashboard</div>
        <div className="sidebar-footer">v1.0 — Internal HR Tool</div>
      </aside>

      {/* Main content */}
      <main className="main">
        <div className="page-header">
          <div>
            <h1>Employee Dashboard</h1>
            <p>Manage your organization's workforce data</p>
          </div>
          <button className="btn btn-primary" onClick={() => setActiveModal("add")}>
            + Add Employee
          </button>
        </div>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-label">Total Employees</div>
            <div className="stat-value">{totalEmployees}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Payroll</div>
            <div className="stat-value">${totalPayroll.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Average Age</div>
            <div className="stat-value">{avgAge || "—"}</div>
          </div>
        </div>

        {/* Table */}
        <div className="card">
          <div className="toolbar">
            <h3>All Employees</h3>
            <div className="toolbar-actions">
              <button className="btn btn-outline" onClick={() => setActiveModal("salary")}>
                Update Salary
              </button>
              <button className="btn btn-danger-outline" onClick={() => setActiveModal("delete")}>
                Bulk Delete
              </button>
            </div>
          </div>

          {employees.length === 0 ? (
            <div className="empty-state">No employees yet. Add your first employee to get started.</div>
          ) : (
            <table>
              <thead>
                <tr><th>ID</th><th>Name</th><th>Age</th><th>Salary</th></tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>#{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.age}</td>
                    <td>${emp.salary.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {/* Add Employee Modal */}
      {activeModal === "add" && (
        <Modal title="Add Employee" subtitle="Enter the employee's details below" onClose={closeModal}>
          <form onSubmit={handleAdd}>
            <div className="field">
              <label>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="field-row">
              <div className="field">
                <label>Age</label>
                <input type="number" value={age} onChange={(e) => setAge(e.target.value)} required />
              </div>
              <div className="field">
                <label>Salary</label>
                <input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} required />
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn-primary">Add Employee</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Bulk Delete Modal */}
      {activeModal === "delete" && (
        <Modal title="Bulk Delete" subtitle="Remove all employees within an age range" onClose={closeModal}>
          <form onSubmit={handleDeleteRange}>
            <div className="field-row">
              <div className="field">
                <label>Age From</label>
                <input type="number" value={ageFrom} onChange={(e) => setAgeFrom(e.target.value)} required />
              </div>
              <div className="field">
                <label>Age To</label>
                <input type="number" value={ageTo} onChange={(e) => setAgeTo(e.target.value)} required />
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn-danger-outline">Delete</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Update Salary Modal */}
      {activeModal === "salary" && (
        <Modal title="Update Salary" subtitle="Change salary for an existing employee" onClose={closeModal}>
          <form onSubmit={handleUpdateSalary}>
            <div className="field">
              <label>Employee Name</label>
              <input value={updateName} onChange={(e) => setUpdateName(e.target.value)} required />
            </div>
            <div className="field">
              <label>New Salary</label>
              <input type="number" value={newSalary} onChange={(e) => setNewSalary(e.target.value)} required />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn-primary">Update</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default App;