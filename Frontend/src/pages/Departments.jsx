
import { useState } from 'react';
import {
    Building2,
    Plus,
    Search,
    Edit,
    Trash2,
    X,
    Users
} from 'lucide-react';

function Departments() {
    const [departments, setDepartments] = useState([
        { id: 1, name: 'Information Technology', manager: 'Rahul Sharma', employees: 12 },
        { id: 2, name: 'Human Resources', manager: 'Priya Verma', employees: 5 },
        { id: 3, name: 'Finance', manager: 'Aman Gupta', employees: 8 },
        { id: 4, name: 'Marketing', manager: 'Neha Singh', employees: 6 }
    ]);

    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const emptyForm = {
        name: '',
        manager: '',
        employees: 0
    };

    const [form, setForm] = useState(emptyForm);

    const filteredDepartments = departments.filter((department) =>
        department.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId) {
            setDepartments(departments.map((department) =>
                department.id === editId
                    ? { ...department, ...form, employees: Number(form.employees) }
                    : department
            ));
        } else {
            setDepartments([
                ...departments,
                {
                    id: Date.now(),
                    ...form,
                    employees: Number(form.employees)
                }
            ]);
        }

        setForm(emptyForm);
        setEditId(null);
        setShowForm(false);
    };

    const handleEdit = (department) => {
        setForm({
            name: department.name,
            manager: department.manager,
            employees: department.employees
        });

        setEditId(department.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this department?')) {
            setDepartments(departments.filter((department) => department.id !== id));
        }
    };

    return (
        <div className="employees-page">
            <div className="employees-header">
                <div>
                    <h2>Departments</h2>
                    <p>Manage company departments and managers</p>
                </div>

                <button
                    className="add-employee-btn"
                    onClick={() => {
                        setForm(emptyForm);
                        setEditId(null);
                        setShowForm(true);
                    }}
                >
                    <Plus size={18} />
                    Add Department
                </button>
            </div>

            <div className="employees-stats">
                <div className="employee-stat-card">
                    <Building2 size={25} />
                    <div>
                        <h3>{departments.length}</h3>
                        <p>Total Departments</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <Users size={25} />
                    <div>
                        <h3>{departments.reduce((total, d) => total + d.employees, 0)}</h3>
                        <p>Total Employees</p>
                    </div>
                </div>
            </div>

            <div className="employees-table-card">
                <div className="employees-toolbar">
                    <div className="employee-search">
                        <Search size={18} />
                        <input
                            placeholder="Search departments..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="employees-table">
                        <thead>
                            <tr>
                                <th>Department</th>
                                <th>Department Manager</th>
                                <th>Employees</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredDepartments.map((department) => (
                                <tr key={department.id}>
                                    <td>
                                        <strong>{department.name}</strong>
                                    </td>
                                    <td>{department.manager || 'Not Assigned'}</td>
                                    <td>{department.employees}</td>
                                    <td>
                                        <div className="employee-actions">
                                            <button onClick={() => handleEdit(department)}>
                                                <Edit size={17} />
                                            </button>
                                            <button onClick={() => handleDelete(department.id)}>
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredDepartments.length === 0 && (
                                <tr>
                                    <td colSpan="4">No departments found.</td>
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
                            <h3>{editId ? 'Edit Department' : 'Add Department'}</h3>
                            <button onClick={() => setShowForm(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <label>Department Name</label>
                            <input
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                placeholder="Enter department name"
                                required
                            />

                            <label>Department Manager</label>
                            <input
                                value={form.manager}
                                onChange={(e) => setForm({ ...form, manager: e.target.value })}
                                placeholder="Enter manager name"
                            />

                            <label>Number of Employees</label>
                            <input
                                type="number"
                                min="0"
                                value={form.employees}
                                onChange={(e) => setForm({ ...form, employees: e.target.value })}
                            />

                            <button className="save-employee-btn" type="submit">
                                {editId ? 'Update Department' : 'Save Department'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Departments;
