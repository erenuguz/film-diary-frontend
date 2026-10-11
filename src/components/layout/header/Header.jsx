import Logo from './components/Logo';
import Nav from './components/Nav';
import './Header.css';
import HeaderSearch from './components/HeaderSearch';
import HeaderActions from './components/HeaderActions';
import MobileToggle from './components/MobileToggle';
import useHeaderMenu from './hooks/useHeaderMenu';
import MobilePanel from './components/MobilePanel';

export default function Header() {
    const {isMenuOpen, headerRef, toggleRef, toggleMenu, closeMenu} =
        useHeaderMenu();
    return (
        <header ref={headerRef} className="header">
            <div className="header__inner">
                <Logo />
                <Nav />
                <HeaderSearch />
                <HeaderActions />
                <MobileToggle
                    isOpen={isMenuOpen}
                    onClick={toggleMenu}
                    buttonRef={toggleRef}
                />
                {isMenuOpen && <MobilePanel onClose={closeMenu} />}
            </div>
        </header>
    );
}
