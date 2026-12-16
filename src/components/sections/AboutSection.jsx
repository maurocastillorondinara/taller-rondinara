import Icon from '../ui/Icon';
import { highlights } from '../../data/site';
import logo from '../../assets/logo.jpg';
import './AboutSection.css';

const AboutSection = () => (
    <section id="nosotros" className="section about">
        <div className="container about__grid">
            <div className="about__media reveal">
                <img src={logo} alt="Logo de Tornería Rondinara" width="1080" height="1080" loading="lazy" />
                <div className="about__badge">
                    <strong>Rondinara</strong>
                    <span>Tornería y cardanes</span>
                </div>
            </div>

            <div className="about__copy">
                <div className="reveal">
                    <p className="eyebrow">Nosotros</p>
                    <h2 className="section__title">
                        Un taller que entiende <span className="text-red">al camionero</span>
                    </h2>
                    <p className="section__lead">
                        En Rondinara hacemos tornería pensada para el transporte. Sabemos que cada día
                        con el camión parado cuesta, por eso trabajamos con precisión, plazos claros y
                        atención directa.
                    </p>
                </div>

                <ul className="about__list">
                    {highlights.map(item => (
                        <li key={item.title} className="reveal">
                            <span className="about__check">
                                <Icon name="check" size={18} />
                            </span>
                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
);

export default AboutSection;
