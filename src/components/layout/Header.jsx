import { useEffect, useState } from 'react';
import useScrollPosition from '../../hooks/useScrollPosition';
import Button from '../ui/Button';
import { whatsappUrl } from '../../data/site';
import logo from '../../assets/logo-horizontal.jpg';
import './Header.css';

const links = [
    { id: 'servicios', label: 'Servicios' },
    { id: 'como-trabajamos', label: 'Cómo trabajamos' },
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'locales', label: 'Locales' },
    { id: 'seguinos', label: 'Seguinos' },
];

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const scrolled = useScrollPosition() > 24;

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const close = () => setIsOpen(false);

    return (
        <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
            <div className="container header__bar">
                <a href="#inicio" className="header__logo" onClick={close}>
                    <img src={logo} alt="Tornería Rondinara" width="646" height="218" />
                </a>

                <nav className="header__nav" aria-label="Principal">
                    <ul>
                        {links.map(link => (
                            <li key={link.id}>
                                <a href={`#${link.id}`}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Button
                    href={whatsappUrl()}
                    variant="primary"
                    size="md"
                    icon="whatsapp"
                    className="header__cta"
                >
                    Pedir presupuesto
                </Button>

                <button
                    className={`header__toggle ${isOpen ? 'is-open' : ''}`}
                    onClick={() => setIsOpen(open => !open)}
                    aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isOpen}
                    aria-controls="menu-movil"
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>

            <nav
                id="menu-movil"
                className={`header__mobile ${isOpen ? 'is-open' : ''}`}
                aria-label="Menú móvil"
                hidden={!isOpen}
            >
                <ul>
                    {links.map(link => (
                        <li key={link.id}>
                            <a href={`#${link.id}`} onClick={close}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <Button href={whatsappUrl()} variant="whatsapp" size="lg" icon="whatsapp" onClick={close}>
                    Escribinos por WhatsApp
                </Button>
            </nav>
        </header>
    );
};

export default Header;
