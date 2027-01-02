import {useState} from 'react';
import Input from './Input';
import IconButton from '../icon-button/IconButton';

export default function PasswordInput(props) {
    const [visible, setVisible] = useState(false);
    return <span className="password-input">
        <Input {...props} type={visible ? 'text' : 'password'} />
        <IconButton icon={visible ? 'eyeOff' : 'eye'} label={visible ? 'Parolayı gizle' : 'Parolayı göster'}
            pressed={visible} onClick={() => setVisible(current => !current)} />
    </span>;
}
