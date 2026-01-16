import React from 'react';
import styles from './Button.module.scss';

interface ButtonProps {
    type: 'button' | 'submit' | 'reset';
    text?: string;
    disabled?: boolean;
    onClick?: () => void;
    children?: React.ReactNode;
    dopClassName?: string;
}

export const Button: React.FC<ButtonProps> = ({ type, text, disabled, onClick, children, dopClassName }) => {
    let btnClassName = text ? styles.button : styles.button_withSvg;
    if (dopClassName && styles[dopClassName]) {
        btnClassName = `${ styles[dopClassName] }`;
    }
    
    return (
        <button 
            type={type} 
            disabled={disabled} 
            onClick={onClick} 
            className={btnClassName}
        >
            {text || children}
        </button>
    );
};

