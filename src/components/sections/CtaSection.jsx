import Button from '../ui/Button';
import { locations, whatsappUrl } from '../../data/site';
import './CtaSection.css';

const CtaSection = () => (
    <section className="cta" aria-labelledby="cta-title">
        <div className="container cta__inner reveal">
            <div>
                <h2 id="cta-title" className="cta__title">¿Camión parado? Lo resolvemos.</h2>
                <p className="cta__text">
                    Escribinos ahora con una foto de la pieza y te respondemos con presupuesto y plazo.
                </p>
            </div>
            <div className="cta__actions">
                <Button href={whatsappUrl()} variant="light" size="lg" icon="whatsapp">
                    Escribir por WhatsApp
                </Button>
                <Button href={`tel:${locations[0].phone}`} variant="dark" size="lg" icon="phone">
                    Llamar
                </Button>
            </div>
        </div>
    </section>
);

export default CtaSection;
