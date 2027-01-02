import {Link} from 'react-router';
import Input from '@/components/ui/input/Input';
import PasswordInput from '@/components/ui/input/PasswordInput';
import './LoginPopover.css';
import Button from '@/components/ui/button/Button';
import {useState, useContext, useEffect, useRef} from 'react';
import {AuthContext} from '@/features/auth/AuthContext';

export default function LoginPopover() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const {signIn,clearPendingAction} = useContext(AuthContext);
    const panel=useRef(null);
    const completed=useRef(false);
    useEffect(()=>{
        const element=panel.current;
        function toggle(event){if(event.newState==='open')completed.current=false;else if(!completed.current)clearPendingAction();}
        element?.addEventListener('toggle',toggle);
        return()=>element?.removeEventListener('toggle',toggle);
    },[clearPendingAction]);

    async function handleSubmit(event) {
        event.preventDefault();
        if (isSubmitting) return;

        const form = event.currentTarget;
        const data = new FormData(form);

        setError('');
        setIsSubmitting(true);

        try {
            await signIn(data.get('email'), data.get('password'));
            completed.current=true;
            form.reset();
            form.closest('[popover]')?.hidePopover();
        } catch (error) {
            setError(
                error instanceof TypeError
                    ? 'Sunucuya ulaşılamadı.'
                    : error.message
            );
        } finally {
            setIsSubmitting(false);
        }
    }
    return (
        <section
            ref={panel}
            id="header-login-popover"
            className="login-popover"
            popover="auto"
            aria-labelledby="header-login-title"
        >
            <h2 id="header-login-title">Giriş yap</h2>

            <form onSubmit={handleSubmit}>
                <label>
                    E-posta
                    <Input
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                    />
                </label>

                <label>
                    Parola
                    <PasswordInput
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                    />
                </label>

                {error && <p role="alert">{error}</p>}

                <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    loading={isSubmitting}
                    loadingLabel="Giriş yapılıyor…"
                >
                    Giriş yap
                </Button>
            </form>

            <p>
                <Link to="/parola-sifirla" onClick={(event) => event.currentTarget.closest('[popover]').hidePopover()}>
                    Parolamı unuttum
                </Link>
            </p>
            <p>
                Hesabın yok mu?{' '}
                <Link
                    to="/register"
                    onClick={(event) => {
                        event.currentTarget.closest('[popover]').hidePopover();
                    }}
                >
                    Kayıt ol
                </Link>
            </p>
        </section>
    );
}
