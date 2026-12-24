
import { useState } from 'react';
import {
    ClipboardList,
    Plus,
    Search,
    Check,
    X,
    CalendarDays
} from 'lucide-react';

function Leave() {
    const [leaves, setLeaves] = useState([
        {
            id: 1,
            name: 'Rahul Sharma',
            type: 'Casual Leave',
            start: '2026-12-20',
            end: '2026-12-21',
            reason: 'Personal work',
            status: 'Pending'
        },
        {
            id: 2,
            name: 'Priya Verma',
            type: 'Sick Leave',
            start: '2026-12-18',
            end: '2026-12-19',
            reason: 'Medical reasons',
            status: 'Approved'
        },
        {
            id: 3,
            name: 'Aman Gupta',
            type: 'Earned Leave',
            start: '2026-12-25',
            end: '2026-12-27',
            reason: 'Family trip',
            status: 'Rejected'
        }
    ]);

    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        name: '',
        type: 'Casual Leave',
        start: '',
        end: '',
        reason: ''
    });

    const filteredLeaves = leaves.filter((leave) =>
        leave.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        setLeaves([
            ...leaves,
            {
                id: Date.now(),
                ...form,
                status: 'Pending'
            }
        ]);

        setForm({
            name: '',
            type: 'Casual Leave',
            start: '',
            end: '',
            reason: ''
        });

        setShowForm(false);
    };

    const updateStatus = (id, status) => {
        setLeaves(leaves.map((leave) =>
            leave.id === id ? { ...leave, status } : leave
        ));
    };

    return (
        <div className="employees-page">
            <div className="employees-header">
                <div>
                    <h2>Leave Management</h2>
                    <p>Manage employee leave requests and approvals</p>
                </div>

                <button
                    className="add-employee-btn"
                    onClick={() => setShowForm(true)}
                >
                    <Plus size={18} />
                    Apply Leave
                </button>
            </div>

            <div className="employees-stats">
                <div className="employee-stat-card">
                    <ClipboardList size={24} />
                    <div>
                        <h3>{leaves.length}</h3>
                        <p>Total Requests</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <CalendarDays size={24} />
                    <div>
                        <h3>{leaves.filter(l => l.status === 'Pending').length}</h3>
                        <p>Pending Requests</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <Check size={24} />
                    <div>
                        <h3>{leaves.filter(l => l.status === 'Approved').length}</h3>
                        <p>Approved Requests</p>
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
                                <th>Leave Type</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Reason</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredLeaves.map((leave) => (
                                <tr key={leave.id}>
                                    <td><strong>{leave.name}</strong></td>
                                    <td>{leave.type}</td>
                                    <td>{leave.start}</td>
                                    <td>{leave.end}</td>
                                    <td>{leave.reason}</td>
                                    <td>
                                        <span className={`employee-status ${leave.status.toLowerCase()}`}>
                                            {leave.status}
                                        </span>
                                    </td>
                                    <td>
                                        {leave.status === 'Pending' && (
                                            <div className="employee-actions">
                                                <button
                                                    title="Approve"
                                                    onClick={() => updateStatus(leave.id, 'Approved')}
                                                >
                                                    <Check size={17} />
                                                </button>
                                                <button
                                                    title="Reject"
                                                    onClick={() => updateStatus(leave.id, 'Rejected')}
                                                >
                                                    <X size={17} />
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}

                            {filteredLeaves.length === 0 && (
                                <tr>
                                    <td colSpan="7">No leave requests found.</td>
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
                            <h3>Apply for Leave</h3>
                            <button onClick={() => setShowForm(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <label>Employee Name</label>
                            <input
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                placeholder="Enter employee name"
                                required
                            />

                            <label>Leave Type</label>
                            <select
                                value={form.type}
                                onChange={(e) => setForm({ ...form, type: e.target.value })}
                            >
                                <option>Casual Leave</option>
                                <option>Sick Leave</option>
                                <option>Earned Leave</option>
                            </select>

                            <label>Start Date</label>
                            <input
                                type="date"
                                value={form.start}
                                onChange={(e) => setForm({ ...form, start: e.target.value })}
                                required
                            />

                            <label>End Date</label>
                            <input
                                type="date"
                                value={form.end}
                                min={form.start}
                                onChange={(e) => setForm({ ...form, end: e.target.value })}
                                required
                            />

                            <label>Reason</label>
                            <textarea
                                value={form.reason}
                                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                                placeholder="Enter reason for leave"
                                required
                            />

                            <button className="save-employee-btn" type="submit">
                                Submit Request
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Leave;
