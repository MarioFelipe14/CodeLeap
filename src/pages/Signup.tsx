import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Signup.css';

const Signup: React.FC = () => {
    const [name, setName] = useState('');
    const { login } = useAuth();

    const handleEnter = () => {
        if (name.trim()) {
            login(name.trim());
        }
    };

    return (
        <div className="modal-overlay">
            <div className="signup-modal modal-content">
                <h1>Welcome to CodeLeap network!</h1>
                <div className="input-group">
                    <label htmlFor="username">Please enter your username</label>
                    <input
                        id="username"
                        type="text"
                        placeholder="John doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleEnter()}
                    />
                </div>
                <div className="actions">
                    <button
                        className="enter-button"
                        onClick={handleEnter}
                        disabled={!name.trim()}
                    >
                        ENTER
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Signup;
