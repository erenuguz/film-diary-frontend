import {Link} from 'react-router';
import './Button.css';

export default function Button({
    children,
    variant = 'primary',
    size = 'medium',
    type = 'button',
    disabled = false,
    loading = false,
    loadingLabel,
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

    const blocked = disabled || loading;
    if (href && !blocked) {
        return (
            <Link {...rest} to={href} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button {...rest} type={type} disabled={blocked} aria-busy={loading || undefined} className={classes}>
            {loading && <span className="button__spinner" aria-hidden="true" />}
            {loading && loadingLabel ? loadingLabel : children}
        </button>
    );
}
