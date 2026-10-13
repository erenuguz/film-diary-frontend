import SectionHeader from '@/components/ui/section-header/SectionHeader';
import Button from '@/components/ui/button/Button';
import './StatusPage.css';

export default function StatusPage({title, description}) {
    return (
        <section className="status-page" aria-labelledby="status-page-title">
            <SectionHeader
                as="h1"
                titleId="status-page-title"
                title={title}
                description={description}
            />

            <div className="status-page__actions">
                <Button href="/">Ana Sayfaya Dön</Button>
                <Button href="/discover" variant="secondary">
                    Keşfet
                </Button>
            </div>
        </section>
    );
}
