import SeriesHorizontalPoster from './components/SeriesHorizontalPoster';
import SeriesHorizontalInfo from './components/SeriesHorizontalInfo';
import './SeriesHorizontalCard.css';

export default function SeriesHorizontalCard({series}) {
    return (
        <article className="series-horizontal-card">
            <SeriesHorizontalPoster series={series} />
            <SeriesHorizontalInfo series={series} />
        </article>
    );
}
