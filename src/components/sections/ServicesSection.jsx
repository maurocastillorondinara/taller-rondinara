import Icon from '../ui/Icon';
import Button from '../ui/Button';
import { services, whatsappUrl } from '../../data/site';
import './ServicesSection.css';

const ServicesSection = () => (
    <section id="servicios" className="section section--paper">
        <div className="container">
            <div className="section__head reveal">
                <p className="eyebrow">Servicios</p>
                <h2 className="section__title">Lo que hacemos por tu camión</h2>
                <p className="section__lead">
                    Tornería pesada para transporte: punteras, diferenciales, cardanes y las piezas
                    que mantienen al camión andando.
                </p>
            </div>

            <ul className="services">
                {services.map((service, index) => (
                    <li
                        key={service.id}
                        className={`service reveal ${service.featured ? 'service--featured' : ''}`}
                        style={{ transitionDelay: `${index * 60}ms` }}
                    >
                        <span className="service__number">{String(index + 1).padStart(2, '0')}</span>
                        <span className="service__icon">
                            <Icon name={service.icon} size={service.featured ? 36 : 28} />
                        </span>
                        {service.badge && <span className="service__badge">{service.badge}</span>}
                        <h3 className="service__title">{service.title}</h3>
                        <p className="service__text">{service.description}</p>
                        <a
                            className="service__link"
                            href={whatsappUrl(
                                service.message ??
                                    `Hola! Quiero consultar por ${service.title.toLowerCase()} para mi camión.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {service.featured ? 'Consultar por mi puntera' : 'Consultar'}
                            <Icon name="arrow" size={16} />
                        </a>
                    </li>
                ))}
            </ul>

            <div className="services__cta reveal">
                <p>¿No ves tu pieza en la lista? Si se puede tornear, lo hacemos.</p>
                <Button href={whatsappUrl('Hola! Tengo una pieza para consultar, les mando una foto.')} variant="dark" icon="whatsapp">
                    Mandanos una foto
                </Button>
            </div>
        </div>
    </section>
);

export default ServicesSection;
