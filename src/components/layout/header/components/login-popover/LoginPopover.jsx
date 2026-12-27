import {Link} from 'react-router';
import Input from '@/components/ui/input/Input';
import './LoginPopover.css';

export default function LoginPopover() {
    return (
        <section
            id="header-login-popover"
            className="login-popover"
            popover="auto"
            aria-labelledby="header-login-title"
        >
            <h2 id="header-login-title">Giriş yap</h2>

            <form onSubmit={(event) => event.preventDefault()}>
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
                    <Input
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                    />
                </label>

                <button type="submit">Giriş yap</button>
            </form>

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
