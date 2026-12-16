import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import ServicesSection from './components/sections/ServicesSection';
import ProcessSection from './components/sections/ProcessSection';
import AboutSection from './components/sections/AboutSection';
import LocationsSection from './components/sections/LocationsSection';
import CtaSection from './components/sections/CtaSection';
import WhatsAppFloat from './components/ui/WhatsAppFloat';
import useReveal from './hooks/useReveal';
import './App.css';

function App() {
    useReveal();

    return (
        <div className="app">
            <a className="skip-link" href="#servicios">
                Saltar al contenido
            </a>
            <Header />
            <main>
                <HeroSection />
                <ServicesSection />
                <ProcessSection />
                <AboutSection />
                <LocationsSection />
                <CtaSection />
            </main>
            <Footer />
            <WhatsAppFloat />
        </div>
    );
}

export default App;
