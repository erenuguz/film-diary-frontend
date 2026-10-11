import './GroupRecommendation.css';

export default function GroupRecommendation({recommendation}) {
    return (
        <article className="group-recommendation">
            <span className="group-recommendation__label">Örnek öneri</span>

            <div className="group-recommendation__details">
                <img
                    src={recommendation.posterUrl}
                    alt=""
                    loading="lazy"
                    className="group-recommendation__poster"
                />

                <div className="group-recommendation__info">
                    <h3 className="group-recommendation__title">
                        {recommendation.title}
                    </h3>

                    <p>{recommendation.year}</p>
                    <p>{recommendation.genres}</p>
                </div>
            </div>

            <p className="group-recommendation__description">
                {recommendation.description}
            </p>
        </article>
    );
}
