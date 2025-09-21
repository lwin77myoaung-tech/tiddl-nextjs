'use client';

import React from 'react';

interface LoginProps {
    showLogin: boolean;
    onLogin: () => void;
    loginUrl: string;
    timer: number;
}

const Login: React.FC<LoginProps> = ({ showLogin, onLogin, loginUrl, timer }) => {
    return (
        <div className="login-container">
            {!showLogin && <button onClick={onLogin} className="button">Login with Tidal</button>}
            {showLogin && (
                <div className="login-prompt">
                    <h2 className="text-3xl font-semibold mb-4 text-center">Login with Tidal</h2>
                    <p>Click the button below to open the login page:</p>
                    <a href={`https://${loginUrl}`} target="_blank" rel="noopener noreferrer" className="button login-prompt-link"><strong>Click to Authenticate</strong></a>
                    <p>Expires in: {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</p>
                </div>
            )}
        </div>
    );
};

export default Login;
