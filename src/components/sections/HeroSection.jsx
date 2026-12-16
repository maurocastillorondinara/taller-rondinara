import Button from '../ui/Button';
import Icon from '../ui/Icon';
import { whatsappUrl } from '../../data/site';
import logo from '../../assets/logo-negro.jpg';
import './HeroSection.css';

const proofs = ['Punteras sin desarmar', 'Diferenciales y cardanes', 'Piezas a medida', '2 sedes en Mar del Plata'];

const HeroSection = () => (
    <section id="inicio" className="hero">
        <div className="hero__stripe" aria-hidden="true" />
        <div className="container hero__grid">
            <div className="hero__copy">
                <p className="eyebrow">Tornería · Mar del Plata</p>
                <h1 className="hero__title">
                    Tornería para <span className="text-red">camiones</span>
                </h1>
                <p className="hero__highlight">
                    Especialistas en punteras de cañonera: las reparamos o reemplazamos sin desarmar el
                    puente.
                </p>
                <p className="hero__lead">
                    También diferenciales, cardanes y piezas a medida para transporte pesado. Mandanos
                    una foto por WhatsApp y te pasamos presupuesto para que tu camión vuelva rápido a
                    la ruta.
                </p>

                <div className="hero__actions">
                    <Button href={whatsappUrl()} variant="whatsapp" size="lg" icon="whatsapp">
                        Pedir presupuesto
                    </Button>
                    <Button href="#locales" variant="ghost" size="lg" icon="pin">
                        Ver locales
                    </Button>
                </div>

                <ul className="hero__proofs">
                    {proofs.map(proof => (
                        <li key={proof}>
                            <Icon name="check" size={18} />
                            {proof}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="hero__visual">
                <img src={logo} alt="" width="571" height="640" />
            </div>
        </div>
    </section>
);

export default HeroSection;
