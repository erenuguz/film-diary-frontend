import SeriesCardPoster from './components/SeriesCardPoster';
import SeriesCardInfo from './components/SeriesCardInfo';
import './SeriesCard.css';

export default function SeriesCard({series}) {
    return (
        <article className="series-card">
            <SeriesCardPoster series={series} />
            <SeriesCardInfo series={series} />
        </article>
    );
}
