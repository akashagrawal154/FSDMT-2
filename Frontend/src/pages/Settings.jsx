
import { useState } from 'react';
import {
    Settings as SettingsIcon,
    User,
    Bell,
    Shield,
    Save
} from 'lucide-react';

function Settings() {
    const [profile, setProfile] = useState({
        company: 'PeopleFlow',
        adminName: 'Administrator',
        email: 'admin@peopleflow.com'
    });

    const [notifications, setNotifications] = useState({
        email: true,
        attendance: true,
        leave: true,
        payroll: false
    });

    const handleSave = (e) => {
        e.preventDefault();
        alert('Settings saved successfully!');
    };

    return (
        <div className="employees-page">
            <div className="employees-header">
                <div>
                    <h2>Settings</h2>
                    <p>Manage your account and application preferences</p>
                </div>
            </div>

            <div className="employees-table-card settings-card">
                <div className="settings-section-title">
                    <User size={21} />
                    <div>
                        <h3>General Settings</h3>
                        <p>Update your company and administrator details</p>
                    </div>
                </div>

                <form onSubmit={handleSave} className="settings-form">
                    <label>Company Name</label>
                    <input
                        value={profile.company}
                        onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                    />

                    <label>Administrator Name</label>
                    <input
                        value={profile.adminName}
                        onChange={(e) => setProfile({ ...profile, adminName: e.target.value })}
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />

                    <div className="settings-section-title">
                        <Bell size={21} />
                        <div>
                            <h3>Notifications</h3>
                            <p>Choose which notifications you want to receive</p>
                        </div>
                    </div>

                    {Object.entries(notifications).map(([key, value]) => (
                        <label className="settings-toggle" key={key}>
                            <span>
                                {key.charAt(0).toUpperCase() + key.slice(1)} Notifications
                            </span>
                            <input
                                type="checkbox"
                                checked={value}
                                onChange={(e) => setNotifications({
                                    ...notifications,
                                    [key]: e.target.checked
                                })}
                            />
                        </label>
                    ))}

                    <div className="settings-section-title">
                        <Shield size={21} />
                        <div>
                            <h3>Security</h3>
                            <p>Your account is protected with authentication</p>
                        </div>
                    </div>

                    <button className="save-employee-btn" type="submit">
                        <Save size={17} />
                        Save Settings
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Settings;
