import Button from '@/components/ui/button/Button';

export default function DiscoverButton() {
    return (
        <Button href="/discover">
            <svg className="hero-actions__play" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 2.5 13 8 4 13.5Z" fill="currentColor" />
            </svg>
            Keşfet
        </Button>
    );
}
