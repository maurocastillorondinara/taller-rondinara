import Icon from '../ui/Icon';
import Button from '../ui/Button';
import { locations, mapsUrl, whatsappUrl } from '../../data/site';
import './LocationsSection.css';

const LocationsSection = () => (
    <section id="locales" className="section section--paper">
        <div className="container">
            <div className="section__head reveal">
                <p className="eyebrow">Locales</p>
                <h2 className="section__title">Vení al taller</h2>
                <p className="section__lead">
                    Dos sedes en Mar del Plata. Elegí la que te quede más cerca y avisanos que venís.
                </p>
            </div>

            <div className="locations">
                {locations.map(location => (
                    <article key={location.id} className="location reveal">
                        <header className="location__head">
                            <span className="location__tag">{location.tag}</span>
                            <h3 className="location__name">{location.name}</h3>
                        </header>

                        <ul className="location__info selectable">
                            <li>
                                <Icon name="pin" size={20} />
                                <span>
                                    {location.address}, {location.city}
                                </span>
                            </li>
                            <li>
                                <Icon name="clock" size={20} />
                                <span>{location.hours}</span>
                            </li>
                            <li>
                                <Icon name="phone" size={20} />
                                <a href={`tel:${location.phone}`}>{location.phoneLabel}</a>
                            </li>
                            <li>
                                <Icon name="mail" size={20} />
                                <a href={`mailto:${location.email}`}>{location.email}</a>
                            </li>
                        </ul>

                        <div className="location__actions">
                            <Button href={mapsUrl(location)} variant="dark" size="sm" icon="pin">
                                Cómo llegar
                            </Button>
                            {location.whatsapp ? (
                                <Button
                                    href={whatsappUrl(`Hola! Quiero llevar un trabajo a ${location.name}.`)}
                                    variant="whatsapp"
                                    size="sm"
                                    icon="whatsapp"
                                >
                                    WhatsApp
                                </Button>
                            ) : (
                                <Button href={`tel:${location.phone}`} variant="primary" size="sm" icon="phone">
                                    Llamar
                                </Button>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default LocationsSection;
