import './Input.css';

export default function Input({type = 'text', className = '', ...rest}) {
    const classes = ['input', className].filter(Boolean).join(' ');

    return <input {...rest} type={type} className={classes} />;
}
