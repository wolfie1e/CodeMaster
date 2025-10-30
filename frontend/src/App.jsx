import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import './styles/themes.css';
import './styles/components.css';
import { setAuthToken } from './services/api';
import { ThemeProvider } from './contexts/ThemeContext';
import Navigation from './components/Navigation';

import ProblemHub from './pages/ProblemHub';
import ModernProblemHub from './components/ModernProblemHub';
import ProblemPage from './pages/ProblemPage';
import ModernProblemPage from './components/ModernProblemPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ModernAuthPage from './components/ModernAuthPage';
import Dashboard from './pages/Dashboard';
import ModernDashboard from './components/ModernDashboard';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setAuthToken(token);
            setIsLoggedIn(true);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setAuthToken(null);
        setIsLoggedIn(false);
        window.location.href = '/'; // Redirect to home page
    };

    return (
        <ThemeProvider>
            <Router>
                <ToastContainer
                    position="top-right"
                    theme="colored"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    className="toast-container"
                />
                <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
                    <Navigation
                        isLoggedIn={isLoggedIn}
                        onLogout={handleLogout}
                    />

                    <main className="min-h-screen">
                        <Routes>
                            <Route path="/" element={<ModernProblemHub />} />
                            <Route path="/problems" element={<ModernProblemHub />} />
                            <Route path="/problems/:id" element={<ModernProblemPage />} />
                            <Route path="/dashboard" element={isLoggedIn ? <ModernDashboard /> : <ModernAuthPage mode="login" setIsLoggedIn={setIsLoggedIn} />} />
                            <Route path="/login" element={<ModernAuthPage mode="login" setIsLoggedIn={setIsLoggedIn} />} />
                            <Route path="/register" element={<ModernAuthPage mode="register" setIsLoggedIn={setIsLoggedIn} />} />
                        </Routes>
                    </main>
                </div>
            </Router>
        </ThemeProvider>
    );
}

export default App;