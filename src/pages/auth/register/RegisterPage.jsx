import {Link} from 'react-router';
import Input from '@/components/ui/input/Input';
import '../AuthPage.css';

export default function RegisterPage() {
    return (
        <section className="auth-page" aria-labelledby="register-title">
            <div className="auth-page__card">
                <h1 id="register-title">Hesap oluştur</h1>
                <p>İzlediklerini kaydet, izlemek istediklerini listele.</p>

                <form
                    className="auth-page__form"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <label>
                        Kullanıcı adı
                        <Input
                            name="username"
                            autoComplete="username"
                            required
                        />
                    </label>

                    <label>
                        Görünen ad
                        <Input
                            name="displayName"
                            autoComplete="nickname"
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
                        <Input
                            type="password"
                            name="password"
                            autoComplete="new-password"
                            required
                        />
                    </label>

                    <label>
                        Parola tekrarı
                        <Input
                            type="password"
                            name="confirmPassword"
                            autoComplete="new-password"
                            required
                        />
                    </label>

                    <button type="submit">Kayıt ol</button>
                </form>

                <p>
                    Zaten hesabın var mı? <Link to="/login">Giriş yap</Link>
                </p>
            </div>
        </section>
    );
}
