
import { useState } from 'react';
import {
    Users,
    UserPlus,
    Search,
    Filter,
    Edit,
    Trash2,
    X
} from 'lucide-react';

function Employees() {
    const [employees, setEmployees] = useState([
        {
            id: 1,
            name: 'Rahul Sharma',
            email: 'rahul@example.com',
            department: 'IT',
            designation: 'Software Developer',
            status: 'Active'
        },
        {
            id: 2,
            name: 'Priya Verma',
            email: 'priya@example.com',
            department: 'HR',
            designation: 'HR Executive',
            status: 'Active'
        },
        {
            id: 3,
            name: 'Aman Gupta',
            email: 'aman@example.com',
            department: 'Finance',
            designation: 'Accountant',
            status: 'Inactive'
        }
    ]);

    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const emptyForm = {
        name: '',
        email: '',
        department: 'IT',
        designation: '',
        status: 'Active'
    };

    const [form, setForm] = useState(emptyForm);

    const filteredEmployees = employees.filter((employee) =>
        `${employee.name} ${employee.email} ${employee.department}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId) {
            setEmployees(employees.map((employee) =>
                employee.id === editId
                    ? { ...employee, ...form }
                    : employee
            ));
        } else {
            setEmployees([
                ...employees,
                { id: Date.now(), ...form }
            ]);
        }

        setForm(emptyForm);
        setEditId(null);
        setShowForm(false);
    };

    const handleEdit = (employee) => {
        setForm({
            name: employee.name,
            email: employee.email,
            department: employee.department,
            designation: employee.designation,
            status: employee.status
        });

        setEditId(employee.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            setEmployees(employees.filter((employee) => employee.id !== id));
        }
    };

    return (
        <div className="employees-page">
            <div className="employees-header">
                <div>
                    <h2>Employees</h2>
                    <p>Manage your organization's employees</p>
                </div>

                <button
                    className="add-employee-btn"
                    onClick={() => {
                        setForm(emptyForm);
                        setEditId(null);
                        setShowForm(true);
                    }}
                >
                    <UserPlus size={18} />
                    Add Employee
                </button>
            </div>

            <div className="employees-stats">
                <div className="employee-stat-card">
                    <Users size={24} />
                    <div>
                        <h3>{employees.length}</h3>
                        <p>Total Employees</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <Users size={24} />
                    <div>
                        <h3>{employees.filter(e => e.status === 'Active').length}</h3>
                        <p>Active Employees</p>
                    </div>
                </div>
            </div>

            <div className="employees-table-card">
                <div className="employees-toolbar">
                    <div className="employee-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search employees..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <Filter size={20} />
                </div>

                <div className="table-responsive">
                    <table className="employees-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEmployees.map((employee) => (
                                <tr key={employee.id}>
                                    <td>
                                        <strong>{employee.name}</strong>
                                        <small>{employee.email}</small>
                                    </td>
                                    <td>{employee.department}</td>
                                    <td>{employee.designation}</td>
                                    <td>
                                        <span className={`employee-status ${employee.status.toLowerCase()}`}>
                                            {employee.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="employee-actions">
                                            <button onClick={() => handleEdit(employee)}>
                                                <Edit size={17} />
                                            </button>
                                            <button onClick={() => handleDelete(employee.id)}>
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredEmployees.length === 0 && (
                                <tr>
                                    <td colSpan="5">No employees found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showForm && (
                <div className="employee-modal-overlay">
                    <div className="employee-modal">
                        <div className="employee-modal-header">
                            <h3>{editId ? 'Edit Employee' : 'Add New Employee'}</h3>
                            <button onClick={() => setShowForm(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <label>Full Name</label>
                            <input
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                placeholder="Enter full name"
                                required
                            />

                            <label>Email Address</label>
                            <input
                                type="email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                placeholder="Enter email"
                                required
                            />

                            <label>Department</label>
                            <select
                                value={form.department}
                                onChange={(e) => setForm({ ...form, department: e.target.value })}
                            >
                                <option>IT</option>
                                <option>HR</option>
                                <option>Finance</option>
                                <option>Marketing</option>
                                <option>Operations</option>
                            </select>

                            <label>Designation</label>
                            <input
                                value={form.designation}
                                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                                placeholder="Enter designation"
                                required
                            />

                            <label>Status</label>
                            <select
                                value={form.status}
                                onChange={(e) => setForm({ ...form, status: e.target.value })}
                            >
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>

                            <button className="save-employee-btn" type="submit">
                                {editId ? 'Update Employee' : 'Save Employee'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Employees;
