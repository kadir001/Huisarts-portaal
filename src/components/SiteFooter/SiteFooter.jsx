import { Link } from 'react-router-dom';
import './SiteFooter.css';

export default function SiteFooter({ compact = false }) {
    return (
        <footer className={`site-footer${compact ? ' site-footer--compact' : ''}`}>
            <div className="site-footer__inner">
                <span className="site-footer__copyright">MijnHuisartsportaal © 2026</span>
                <nav className="site-footer__links" aria-label="Informatie en contact">
                    <Link to="/privacybeleid">Privacybeleid</Link>
                    <Link to="/algemene-voorwaarden">Algemene voorwaarden</Link>
                    <Link to="/contact">Contact</Link>
                </nav>
            </div>
        </footer>
    );
}
