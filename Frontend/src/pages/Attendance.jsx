
import { useState } from 'react';
import {
    CalendarCheck,
    Clock,
    Search,
    LogIn,
    LogOut,
    CheckCircle,
    XCircle
} from 'lucide-react';

function Attendance() {
    const [attendance, setAttendance] = useState([
        { id: 1, name: 'Rahul Sharma', department: 'IT', checkIn: '09:05 AM', checkOut: '06:00 PM', status: 'Present' },
        { id: 2, name: 'Priya Verma', department: 'HR', checkIn: '09:15 AM', checkOut: '06:10 PM', status: 'Present' },
        { id: 3, name: 'Aman Gupta', department: 'Finance', checkIn: '--', checkOut: '--', status: 'Absent' },
        { id: 4, name: 'Neha Singh', department: 'Marketing', checkIn: '09:30 AM', checkOut: '--', status: 'Present' }
    ]);

    const [search, setSearch] = useState('');

    const filteredAttendance = attendance.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    const presentCount = attendance.filter(item => item.status === 'Present').length;
    const absentCount = attendance.filter(item => item.status === 'Absent').length;

    const markCheckIn = () => {
        const now = new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        setAttendance(attendance.map((item, index) =>
            index === 0
                ? { ...item, checkIn: now, status: 'Present' }
                : item
        ));
    };

    const markCheckOut = () => {
        const now = new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        setAttendance(attendance.map((item, index) =>
            index === 0
                ? { ...item, checkOut: now }
                : item
        ));
    };

    return (
        <div className="employees-page">
            <div className="employees-header">
                <div>
                    <h2>Attendance Management</h2>
                    <p>Track and manage daily employee attendance</p>
                </div>
            </div>

            <div className="employees-stats">
                <div className="employee-stat-card">
                    <CheckCircle size={25} />
                    <div>
                        <h3>{presentCount}</h3>
                        <p>Present Today</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <XCircle size={25} />
                    <div>
                        <h3>{absentCount}</h3>
                        <p>Absent Today</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <CalendarCheck size={25} />
                    <div>
                        <h3>{attendance.length}</h3>
                        <p>Total Employees</p>
                    </div>
                </div>
            </div>

            <div className="employees-table-card">
                <div className="employees-toolbar">
                    <div className="employee-search">
                        <Search size={18} />
                        <input
                            placeholder="Search employees..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="employee-actions">
                        <button onClick={markCheckIn} title="Check In">
                            <LogIn size={18} />
                        </button>
                        <button onClick={markCheckOut} title="Check Out">
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="employees-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Department</th>
                                <th>Check In</th>
                                <th>Check Out</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredAttendance.map((item) => (
                                <tr key={item.id}>
                                    <td><strong>{item.name}</strong></td>
                                    <td>{item.department}</td>
                                    <td>{item.checkIn}</td>
                                    <td>{item.checkOut}</td>
                                    <td>
                                        <span className={`employee-status ${item.status.toLowerCase()}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {filteredAttendance.length === 0 && (
                                <tr>
                                    <td colSpan="5">No attendance records found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Attendance;
