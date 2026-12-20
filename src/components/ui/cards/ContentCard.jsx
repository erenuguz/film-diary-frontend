import './ContentCard.css';
import VerticalCard from './vertical-card/VerticalCard';
import HorizontalCard from './horizontal-card/HorizontalCard';

export default function ContentCard({variant, ...props}) {
    return variant === 'horizontal' ? <HorizontalCard {...props} /> : <VerticalCard {...props} />;
}
