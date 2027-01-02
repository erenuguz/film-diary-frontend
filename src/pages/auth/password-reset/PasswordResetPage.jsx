import {useContext, useState} from 'react';
import {Link, useLocation} from 'react-router';
import Input from '@/components/ui/input/Input';
import PasswordInput from '@/components/ui/input/PasswordInput';
import Button from '@/components/ui/button/Button';
import {AuthContext} from '@/features/auth/AuthContext';
import {passwordMax, passwordMin} from '@/features/auth/data/accountRules';
import {requestPasswordReset, resetPassword} from '@/features/auth/api/authApi';
import '../AuthPage.css';

export default function PasswordResetPage() {
    const {hash} = useLocation();
    const suppliedToken = new URLSearchParams(hash.slice(1)).get('token');
    const token = /^[A-Za-z0-9_-]{43}$/.test(suppliedToken ?? '') ? suppliedToken : null;
    return <PasswordResetForm key={token ?? 'request'} token={token} />;
}

function PasswordResetForm({token}) {
    const {clearSession} = useContext(AuthContext);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState('');
    const [result, setResult] = useState('');

    async function submit(event) {
        event.preventDefault();
        if (pending) return;
        const fields = new FormData(event.currentTarget);
        setError('');
        setPending(true);
        try {
            if (token) {
                const password = fields.get('password');
                if (password !== fields.get('confirm')) throw new Error('Parolalar eşleşmiyor.');
                await resetPassword(token, password);
                clearSession();
                window.history.replaceState(window.history.state, '', window.location.pathname);
                setResult('Parolan güncellendi. Yeni parolanla giriş yapabilirsin.');
            } else {
                await requestPasswordReset(fields.get('email'));
                setResult('Bu adrese bağlı bir hesap varsa parola sıfırlama bağlantısı gönderilir.');
            }
        } catch (failure) {
            setError(failure instanceof TypeError ? 'Sunucuya ulaşılamadı. Biraz sonra tekrar dene.' : failure.message);
        } finally {
            setPending(false);
        }
    }

    return (
        <section className="auth-page" aria-labelledby="password-reset-title">
            <div className="auth-page__card">
                <h1 id="password-reset-title">Parola sıfırla</h1>
                {result ? (
                    <>
                        <p role="status">{result}</p>
                        <Button variant="secondary" popoverTarget="header-login-popover">Giriş yap</Button>
                    </>
                ) : (
                    <form className="auth-page__form" onSubmit={submit}>
                        {token ? (
                            <>
                                <label>Yeni parola
                                    <PasswordInput name="password" type="password" autoComplete="new-password"
                                        minLength={passwordMin} maxLength={passwordMax} required />
                                    <small>En az {passwordMin} karakter.</small>
                                </label>
                                <label>Yeni parola tekrarı
                                    <PasswordInput name="confirm" type="password" autoComplete="new-password" required />
                                </label>
                            </>
                        ) : (
                            <label>E-posta
                                <Input name="email" type="email" autoComplete="email" maxLength={254} required />
                            </label>
                        )}
                        {error && <p role="alert">{error}</p>}
                        <Button type="submit" loading={pending} loadingLabel="Bekle…">
                            {token ? 'Parolayı güncelle' : 'Sıfırlama bağlantısı iste'}
                        </Button>
                    </form>
                )}
                {token && error && <Link to="/parola-sifirla" reloadDocument>Yeni bağlantı iste</Link>}
            </div>
        </section>
    );
}
