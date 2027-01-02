import './WatchedRating.css';

export default function WatchedRating({score}) {
    return (
        <p className="watched-rating">
            {score === undefined ? 'Henüz puan vermedin' : <>Senin puanın <strong>{score} / 10</strong></>}
        </p>
    );
}
