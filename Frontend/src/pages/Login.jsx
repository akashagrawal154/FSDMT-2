
import { useState } from 'react';
import {
    Users,
    Lock,
    Mail,
    Eye,
    EyeOff
} from 'lucide-react';

import API from '../services/api';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await API.post('/auth/login', {
                email,
                password
            });

            const token = response.data.token;

            if (!token) {
                throw new Error('Login response did not contain a token');
            }

            localStorage.setItem('token', token);
            onLogin();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                'Login failed'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-logo">
                    <Users size={27} />
                </div>

                <h1>Welcome Back</h1>
                <p>Sign in to your PeopleFlow account</p>

                <form onSubmit={handleLogin}>
                    <label>Email Address</label>

                    <div className="login-input">
                        <Mail size={18} />
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <label>Password</label>

                    <div className="login-input">
                        <Lock size={18} />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <button
                        className="login-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="login-footer">
                    Secure Employee Management System
                </div>
            </div>
        </div>
    );
}

export default Login;
