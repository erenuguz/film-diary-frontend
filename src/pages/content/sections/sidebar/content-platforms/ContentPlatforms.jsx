import PlatformAvailability from '@/features/catalog/components/platform-availability/PlatformAvailability';

export default function ContentPlatforms({credits, failed}) {
    return (
        <section className="content-rating-panel" aria-labelledby="content-platforms-title">
            <h2 id="content-platforms-title">Nerede izlenir?</h2>
            <PlatformAvailability credits={credits} failed={failed} showTitle={false} />
        </section>
    );
}
