import { useState } from 'react';
import { ShieldCheck, User, BookOpen, Settings, HelpCircle } from 'lucide-react';
import '../../styles/LoginPage.css';

const LoginPage = () => {
    const [activeRole, setActiveRole] = useState('siswa'); // siswa, guru, admin
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        console.log('Login attempt:', { activeRole, email, password });
        // Handle login logic here later
    };

    return (
        <>
            <div className="login-container">
                <div className="login-header">
                    <div className="shield-icon-container">
                        <ShieldCheck size={32} strokeWidth={2.5} />
                    </div>
                    <h1>CBT System</h1>
                    <p>Computer Based Test dengan AI Anti-Cheating</p>
                </div>

                <div className="role-switcher-label">Login sebagai</div>
                <div className="role-switcher">
                    <button 
                        className={`role-button ${activeRole === 'siswa' ? 'active' : ''}`}
                        onClick={() => setActiveRole('siswa')}
                    >
                        <User size={24} />
                        <span>Siswa</span>
                    </button>
                    <button 
                        className={`role-button ${activeRole === 'guru' ? 'active' : ''}`}
                        onClick={() => setActiveRole('guru')}
                    >
                        <BookOpen size={24} />
                        <span>Guru</span>
                    </button>
                    <button 
                        className={`role-button ${activeRole === 'admin' ? 'active' : ''}`}
                        onClick={() => setActiveRole('admin')}
                    >
                        <Settings size={24} />
                        <span>Admin</span>
                    </button>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email</label>
                        <input 
                            type="email" 
                            className="form-input" 
                            placeholder="nama@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            className="form-input" 
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="login-button">
                        Login
                    </button>
                </form>

                <div className="demo-credentials">
                    <strong>Demo Credentials:</strong>
                    <br />
                    Email: any@email.com
                    <br />
                    Password: any password
                </div>
            </div>

            <p className="footer-text">
                Sistem CBT dengan teknologi AI untuk mencegah kecurangan
            </p>

            <button className="help-button">
                <HelpCircle size={20} />
            </button>
        </>
    );
};

export default LoginPage;
