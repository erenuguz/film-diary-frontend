import Input from '@/components/ui/input/Input';
import PasswordInput from '@/components/ui/input/PasswordInput';
import '../AuthPage.css';
import Button from '@/components/ui/button/Button';
import {useContext,useState} from 'react';
import {Link,useNavigate} from 'react-router';
import {AuthContext} from '@/features/auth/AuthContext';
import {registerUser} from '@/features/auth/api/authApi';
import {displayNameMax, passwordMax, passwordMin, usernameHint, usernamePattern} from '@/features/auth/data/accountRules';

export default function RegisterPage() {
    const {signIn}=useContext(AuthContext);
    const navigate=useNavigate();
    const [passwordError, setPasswordError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [registered, setRegistered] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        if (isSubmitting) return;

        const form = event.currentTarget;
        const data = new FormData(form);
        const password = data.get('password');

        setSubmitError('');
        setRegistered(false);

        if (password !== data.get('confirmPassword')) {
            setPasswordError('Parolalar eşleşmiyor.');
            return;
        }

        setPasswordError('');
        setIsSubmitting(true);

        try {
            await registerUser({
                username: data.get('username'),
                displayName: data.get('displayName'),
                email: data.get('email'),
                password,
            });

            setRegistered(true);
            try {await signIn(data.get('email'),password);navigate('/',{replace:true});} catch {form.reset();}
        } catch (error) {
            setSubmitError(
                error instanceof TypeError
                    ? 'Sunucuya ulaşılamadı. Biraz sonra tekrar dene.'
                    : error.message
            );
        } finally {
            setIsSubmitting(false);
        }
    }
    return (
        <section className="auth-page" aria-labelledby="register-title">
            <div className="auth-page__card">
                <h1 id="register-title">Hesap oluştur</h1>
                <p>İzlediklerini kaydet, izlemek istediklerini listele.</p>

                {registered ? (
                    <>
                        <p role="status">Hesabın oluşturuldu. Koleksiyonunu oluşturmaya başlamak için giriş yap.</p>
                        <Button popoverTarget="header-login-popover" fullWidth>Giriş yap</Button>
                    </>
                ) : <>
                    <form className="auth-page__form" onSubmit={handleSubmit}>
                        <label>
                            Kullanıcı adı
                            <Input
                                name="username"
                                autoComplete="username"
                                pattern={usernamePattern}
                                title={usernameHint}
                                required
                            />
                            <small>{usernameHint}</small>
                        </label>

                        <label>
                            Görünen ad
                            <Input
                                name="displayName"
                                autoComplete="nickname"
                                maxLength={displayNameMax}
                                required
                            />
                        </label>

                        <label>
                            E-posta
                            <Input
                                type="email"
                                name="email"
                                autoComplete="email"
                                required
                            />
                        </label>

                        <label>
                            Parola
                            <PasswordInput
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                required
                                minLength={passwordMin}
                                maxLength={passwordMax}
                            />
                            <small>En az {passwordMin} karakter.</small>
                        </label>

                        <label>
                            Parola tekrarı
                            <PasswordInput
                                type="password"
                                name="confirmPassword"
                                autoComplete="new-password"
                                aria-invalid={Boolean(passwordError)}
                                aria-describedby={
                                    passwordError
                                        ? 'register-password-error'
                                        : undefined
                                }
                                required
                            />
                        </label>
                        {passwordError && (
                            <p id="register-password-error" role="alert">
                                {passwordError}
                            </p>
                        )}

                        <label className="register-terms"><input type="checkbox" name="terms" required/> <span><Link to="/terms" target="_blank" rel="noreferrer">Kullanım koşullarını</Link> kabul ediyorum ve <Link to="/privacy" target="_blank" rel="noreferrer">gizlilik bildirimini</Link> okudum.</span></label>
                        {submitError && <p role="alert">{submitError}</p>}

                        <Button type="submit" loading={isSubmitting} loadingLabel="Kaydediliyor…" fullWidth>
                            Kayıt ol
                        </Button>
                    </form>

                    <p>
                        Zaten hesabın var mı?{' '}
                        <Button
                            type="button"
                            variant="ghost"
                            popoverTarget="header-login-popover"
                        >
                            Giriş yap
                        </Button>
                    </p>
                </>}
            </div>
        </section>
    );
}
