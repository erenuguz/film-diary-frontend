import {Link} from 'react-router';
import './Button.css';

export default function Button({
    children,
    variant = 'primary',
    size = 'medium',
    type = 'button',
    disabled = false,
    fullWidth = false,
    className = '',
    href,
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

    if (href && !disabled) {
        return (
            <Link {...rest} to={href} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button {...rest} type={type} disabled={disabled} className={classes}>
            {children}
        </button>
    );
}
