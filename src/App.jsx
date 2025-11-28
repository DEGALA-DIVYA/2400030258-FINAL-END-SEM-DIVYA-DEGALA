import { useState } from 'react'
import Login from './Login'
import Signup from './Signup'
import StudentRecords from './StudentRecords'

function App() {
  const [authState, setAuthState] = useState('login'); // 'login', 'signup', 'authenticated'
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setAuthState('authenticated');
  };

  const handleSignup = (userData) => {
    setUser(userData);
    setAuthState('authenticated');
  };

  const handleLogout = () => {
    setUser(null);
    setAuthState('login');
    localStorage.removeItem('user');
  };

  const switchToSignup = () => {
    setAuthState('signup');
  };

  const switchToLogin = () => {
    setAuthState('login');
  };

  if (authState === 'login') {
    return <Login onLogin={handleLogin} onSwitchToSignup={switchToSignup} />;
  }

  if (authState === 'signup') {
    return <Signup onSignup={handleSignup} onSwitchToLogin={switchToLogin} />;
  }

  return <StudentRecords user={user} onLogout={handleLogout} />;
}

export default App;
