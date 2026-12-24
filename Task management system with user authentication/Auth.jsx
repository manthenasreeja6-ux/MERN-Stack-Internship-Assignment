import { useState } from 'react';
import API from './api';

function Auth({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage('');

        try {
            if (isLogin) {
                const response = await API.post('/api/auth/login', {
    email,
    password
});

                localStorage.setItem('token', response.data.token);
localStorage.setItem('user', JSON.stringify(response.data.user));
onLogin(response.data.user);
console.log("USER SAVED:", localStorage.getItem('user'));
console.log("USER OBJECT:", response.data.user);
console.log("LOGIN RESPONSE:", response.data);
            } else {
               const response = await API.post('/api/auth/register', {
    name,
    email,
    password
});
                setMessage(response.data.message);
                setIsLogin(true);
            }

       } catch (error) {
    console.error('Registration/Login Error:', error);

    console.log('Error Response:', error.response?.data);
    console.log('Error Status:', error.response?.status);

    setMessage(
        error.response?.data?.message || 'Something went wrong'
    );
}
    }

    return (
        <div className="auth-container">
            <div className="auth-box">

                <h1>{isLogin ? 'Welcome Back!' : 'Create Account'}</h1>

                <p>
                    {isLogin
                        ? 'Login to manage your tasks'
                        : 'Register to get started'}
                </p>

                <form onSubmit={handleSubmit}>

                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">
                        {isLogin ? 'Login' : 'Register'}
                    </button>

                </form>

                {message && <p>{message}</p>}

                <p>
                    {isLogin
                        ? "Don't have an account?"
                        : 'Already have an account?'}

                    <button
                        type="button"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setMessage('');
                        }}
                    >
                        {isLogin ? 'Register' : 'Login'}
                    </button>
                </p>

            </div>
        </div>
    );
}

export default Auth;