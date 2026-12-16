import Icon from './Icon';
import { whatsappUrl } from '../../data/site';
import './WhatsAppFloat.css';

const WhatsAppFloat = () => (
    <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Pedir presupuesto por WhatsApp"
    >
        <Icon name="whatsapp" size={30} />
        <span className="whatsapp-float__label">¿Consultas? Escribinos</span>
    </a>
);

export default WhatsAppFloat;
