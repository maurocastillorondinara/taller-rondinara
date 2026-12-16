import Icon from '../ui/Icon';
import { locations, socials, whatsappUrl } from '../../data/site';
import logo from '../../assets/logo-horizontal.jpg';
import './Footer.css';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer id="contacto" className="footer">
            <div className="container footer__grid">
                <div className="footer__brand">
                    <img src={logo} alt="Tornería Rondinara" width="646" height="218" loading="lazy" />
                    <p>Tornería especializada en camiones y transporte pesado. Mar del Plata, Buenos Aires.</p>
                </div>

                {locations.map(location => (
                    <div key={location.id} className="footer__col">
                        <h3>{location.name}</h3>
                        <ul className="selectable">
                            <li>
                                {location.address}, {location.city}
                            </li>
                            <li>{location.hours}</li>
                            <li>
                                <a href={`tel:${location.phone}`}>{location.phoneLabel}</a>
                            </li>
                            <li>
                                <a href={`mailto:${location.email}`}>{location.email}</a>
                            </li>
                        </ul>
                    </div>
                ))}

                <div id="seguinos" className="footer__col">
                    <h3>Seguinos</h3>
                    <ul className="footer__social">
                        {socials.map(social => (
                            <li key={social.id}>
                                <a
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${social.label} ${social.handle}`}
                                    title={social.label}
                                >
                                    <Icon name={social.id} size={22} />
                                </a>
                            </li>
                        ))}
                        <li>
                            <a
                                href={whatsappUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`WhatsApp ${locations[0].phoneLabel}`}
                                title="WhatsApp"
                                className="footer__social-whatsapp"
                            >
                                <Icon name="whatsapp" size={22} />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container footer__bottom">
                <p>© {year} Tornería Rondinara. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;
