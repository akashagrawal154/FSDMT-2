
import {
    ChartNoAxesCombined,
    Users,
    Wallet,
    CalendarCheck,
    TrendingUp
} from 'lucide-react';

function Reports() {
    const departmentData = [
        { name: 'IT', employees: 40, percentage: 80 },
        { name: 'HR', employees: 15, percentage: 30 },
        { name: 'Finance', employees: 25, percentage: 50 },
        { name: 'Marketing', employees: 20, percentage: 40 }
    ];

    return (
        <div className="employees-page">
            <div className="employees-header">
                <div>
                    <h2>Reports & Analytics</h2>
                    <p>Overview of employee and business performance</p>
                </div>
            </div>

            <div className="employees-stats">
                <div className="employee-stat-card">
                    <Users size={25} />
                    <div>
                        <h3>100</h3>
                        <p>Total Employees</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <CalendarCheck size={25} />
                    <div>
                        <h3>92%</h3>
                        <p>Attendance Rate</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <Wallet size={25} />
                    <div>
                        <h3>₹24.5L</h3>
                        <p>Monthly Payroll</p>
                    </div>
                </div>

                <div className="employee-stat-card">
                    <TrendingUp size={25} />
                    <div>
                        <h3>12%</h3>
                        <p>Growth</p>
                    </div>
                </div>
            </div>

            <div className="employees-table-card">
                <div className="employees-header">
                    <div>
                        <h2>Department Overview</h2>
                        <p>Employee distribution by department</p>
                    </div>
                    <ChartNoAxesCombined size={25} />
                </div>

                <div className="report-departments">
                    {departmentData.map((department) => (
                        <div className="report-department" key={department.name}>
                            <div className="report-department-info">
                                <strong>{department.name}</strong>
                                <span>{department.employees} Employees</span>
                            </div>

                            <div className="report-progress">
                                <div
                                    className="report-progress-fill"
                                    style={{ width: `${department.percentage}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Reports;
