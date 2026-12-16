import Button from '../ui/Button';
import { steps, whatsappUrl } from '../../data/site';
import './ProcessSection.css';

const ProcessSection = () => (
    <section id="como-trabajamos" className="section section--dark process">
        <div className="container">
            <div className="section__head reveal">
                <p className="eyebrow">Cómo trabajamos</p>
                <h2 className="section__title">Del WhatsApp a la ruta en 4 pasos</h2>
                <p className="section__lead">
                    Sin vueltas: nos contás qué necesitás, te decimos cuánto sale y cuándo está.
                </p>
            </div>

            <ol className="process__steps">
                {steps.map((step, index) => (
                    <li key={step.title} className="process__step reveal" style={{ transitionDelay: `${index * 80}ms` }}>
                        <span className="process__index">{index + 1}</span>
                        <h3 className="process__title">{step.title}</h3>
                        <p className="process__text">{step.text}</p>
                    </li>
                ))}
            </ol>

            <div className="process__cta reveal">
                <Button href={whatsappUrl()} variant="whatsapp" size="lg" icon="whatsapp">
                    Empezar por WhatsApp
                </Button>
            </div>
        </div>
    </section>
);

export default ProcessSection;
