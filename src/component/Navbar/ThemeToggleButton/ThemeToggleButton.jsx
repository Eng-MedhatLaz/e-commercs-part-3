// src/components/ThemeToggleButton.jsx
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';



const ThemeToggleButton = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <button onClick={toggleTheme} className="btn btn-outline-secondary">
            {theme === 'light' ? '🌙 Dark Mode' : '🌞 Light Mode'}
        </button>
    );
};

export default ThemeToggleButton;

