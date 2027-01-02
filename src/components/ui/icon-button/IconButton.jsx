import Button from '../button/Button';
import Icon from '../icon/Icon';
import './IconButton.css';

export default function IconButton({icon, label, pressed, filled, className = '', children, ...props}) {
    return <Button variant="ghost" {...props} className={`icon-button ${className}`}
        aria-label={label} title={label} aria-pressed={pressed}>
        <Icon name={icon} filled={filled} />{children}
    </Button>;
}
