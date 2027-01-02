import './Input.css';
export default function Textarea({className = '', ...props}) {
    return <textarea {...props} className={`input input--textarea ${className}`} />;
}
