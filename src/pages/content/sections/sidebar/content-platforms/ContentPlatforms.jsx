import CardPlatforms from '@/components/ui/cards/shared/horizontal/card-side-panel/card-platforms/CardPlatforms';

export default function ContentPlatforms({credits, failed}) {
    return (
        <section className="content-rating-panel" aria-labelledby="content-platforms-title">
            <h2 id="content-platforms-title">Nerede izlenir?</h2>
            <CardPlatforms credits={credits} failed={failed} showTitle={false} />
        </section>
    );
}
