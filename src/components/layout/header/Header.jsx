import Logo from './components/Logo';
import './Header.css';

export default function Header() {
    return (
        <header className="header">
            <div className="header__inner">
                <Logo />
            </div>
        </header>
    );
}
