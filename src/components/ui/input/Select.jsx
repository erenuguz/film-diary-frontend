import './Input.css';
export default function Select({className = '', children, ...props}) {
    return <select {...props} className={`input input--select ${className}`}>{children}</select>;
}
