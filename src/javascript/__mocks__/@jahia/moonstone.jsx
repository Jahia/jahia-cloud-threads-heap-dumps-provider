/* Minimal moonstone mock for Vitest: render plain DOM so tests can assert on it. */
import React from 'react';

export const Button = ({label, onClick, isDisabled, buttonRef}) => (
    <button ref={buttonRef} type="button" disabled={isDisabled} onClick={onClick}>{label}</button>
);

export const Loader = () => <div data-testid="loader"/>;

export const Typography = ({children}) => <span>{children}</span>;

export const Header = ({title, mainActions}) => <header><h1>{title}</h1>{mainActions}</header>;

export const Input = ({size, ...props}) => <input data-size={size} {...props}/>;

export const LayoutContent = ({header, children}) => <div>{header}{children}</div>;

export const Paper = ({children}) => <section>{children}</section>;
