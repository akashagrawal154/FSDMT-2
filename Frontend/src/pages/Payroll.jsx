
import { useState } from 'react';
import {
    Wallet,
    Search,
    Plus,
    X,
    IndianRupee,
    Download,
    CheckCircle
} from 'lucide-react';

function Payroll() {
    const [payrolls, setPayrolls] = useState([
        {
            id: 1,
            name: 'Rahul Sharma',
            department: 'IT',
            month: 'December 2026',
            basic: 45000,
            allowances: 5000,
            deductions: 2000,
            status: 'Paid'
        },
        {
            id: 2,
            name: 'Priya Verma',
            department: 'HR',
            month: 'December 2026',
            basic: 35000,
            allowances: 4000,
            deductions: 1500,
            status: 'Pending'
        },
        {
            id: 3,
            name: 'Aman Gupta',
            department: 'Finance',
            month: 'December 2026',
            basic: 40000,
            allowances: 4500,
            deductions: 1800,
            status: 'Paid'
        }
    ]);

    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        name: '',
        department: 'IT',
        month: 'December 2026',
        basic: '',
        allowances: '',
        deductions: ''
    });

    const filteredPayrolls = payrolls.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    const totalPayroll = payrolls.reduce(
        (total, item) => total + item.basic + item.allowances - item.deductions,
        0
    );

    const addPayroll = (e) => {
        e.preventDefault();

        setPayrolls([
            ...payrolls,
            {
                id: Date.now(),
                ...form,
                basic: Number(form.basic),
                allowances: Number(form.allowances),
                deductions: Number(form.deductions),
                status: 'Pending'
            }
        ]);

        setForm({
            name: '',
            department: 'IT',
            month: 'December 2026',
            basic: '',
            allowances: '',
            deductions: ''
        });

        setShowForm(false);
    };

    const updateStatus = (id) => {
        setPayrolls(payrolls.map((item) =>
            item.id === id ? { ...item, status: 'Paid' } : item
        ));
    };

    return (
        <div className="employees-page">
            <div className="employees-header">
                <div>
                    <h2>Payroll Management</h2>
                    <p>Manage employee salaries and monthly payments</p>
                </div>

                <button
                    className="add-employee-btn"
                    onClick={() => setShowForm(true)}
                >
                    <Plus size={18} />
                    Generate Payroll
                </button>
            </div>

            <div className="employees-stats">
                <div className="employee-stat-card">
                    <IndianRupee size={25} />
                    <div>
                        <h3>₹{totalPayroll.toLocaleString('en-IN')}</h3>
                        <p>Total Net Payroll</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <CheckCircle size={25} />
                    <div>
                        <h3>{payrolls.filter(p => p.status === 'Paid').length}</h3>
                        <p>Paid Salaries</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <Wallet size={25} />
                    <div>
                        <h3>{payrolls.filter(p => p.status === 'Pending').length}</h3>
                        <p>Pending Payments</p>
                    </div>
                </div>
            </div>

            <div className="employees-table-card">
                <div className="employees-toolbar">
                    <div className="employee-search">
                        <Search size={18} />
                        <input
                            placeholder="Search employee..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="employees-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Department</th>
                                <th>Month</th>
                                <th>Basic Salary</th>
                                <th>Net Salary</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredPayrolls.map((item) => {
                                const netSalary = item.basic + item.allowances - item.deductions;

                                return (
                                    <tr key={item.id}>
                                        <td><strong>{item.name}</strong></td>
                                        <td>{item.department}</td>
                                        <td>{item.month}</td>
                                        <td>₹{item.basic.toLocaleString('en-IN')}</td>
                                        <td><strong>₹{netSalary.toLocaleString('en-IN')}</strong></td>
                                        <td>
                                            <span className={`employee-status ${item.status.toLowerCase()}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td>
                                            {item.status === 'Pending' && (
                                                <button
                                                    className="payroll-action-btn"
                                                    onClick={() => updateStatus(item.id)}
                                                >
                                                    Mark Paid
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}

                            {filteredPayrolls.length === 0 && (
                                <tr>
                                    <td colSpan="7">No payroll records found.</td>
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
                            <h3>Generate Payroll</h3>
                            <button onClick={() => setShowForm(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={addPayroll}>
                            <label>Employee Name</label>
                            <input
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                placeholder="Enter employee name"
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

                            <label>Month</label>
                            <input
                                value={form.month}
                                onChange={(e) => setForm({ ...form, month: e.target.value })}
                                placeholder="e.g. December 2026"
                                required
                            />

                            <label>Basic Salary (₹)</label>
                            <input
                                type="number"
                                min="0"
                                value={form.basic}
                                onChange={(e) => setForm({ ...form, basic: e.target.value })}
                                required
                            />

                            <label>Allowances (₹)</label>
                            <input
                                type="number"
                                min="0"
                                value={form.allowances}
                                onChange={(e) => setForm({ ...form, allowances: e.target.value })}
                            />

                            <label>Deductions (₹)</label>
                            <input
                                type="number"
                                min="0"
                                value={form.deductions}
                                onChange={(e) => setForm({ ...form, deductions: e.target.value })}
                            />

                            <button className="save-employee-btn" type="submit">
                                Generate Payroll
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Payroll;
