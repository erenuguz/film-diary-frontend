import './Button.css';

export default function Button({
    children,
    variant = 'primary',
    size = 'medium',
    type = 'button',
    disabled = false,
    fullWidth = false,
    className = '',
    ...rest
}) {
    const classes = [
        'button',
        `button--${variant}`,
        `button--${size}`,
        fullWidth && 'button--full-width',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button {...rest} type={type} disabled={disabled} className={classes}>
            {children}
        </button>
    );
}
