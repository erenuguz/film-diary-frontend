import Button from '@/components/ui/button/Button';
import './StatusPage.css';

export default function StatusPage({title, description}) {
    return (
        <section className="status-page" aria-labelledby="status-page-title">
            <header className="status-page__header">
                <h1 id="status-page-title">{title}</h1>
                <p>{description}</p>
            </header>

            <div className="status-page__actions">
                <Button href="/">Ana Sayfaya Dön</Button>
                <Button href="/discover" variant="secondary">Keşfet</Button>
            </div>
        </section>
    );
}
