import {useState} from 'react';
import Button from '@/components/ui/button/Button';
import './ContentOverview.css';

function ExpandableOverview({overview}) {
    const [expanded, setExpanded] = useState(false);
    const long = overview.length > 180;
    return <div className="content-overview-wrap">
        <p className="content-overview" data-expanded={expanded || !long}>{overview}</p>
        {long && <Button size="small" variant="ghost" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Daha az göster' : 'Devamını oku'}</Button>}
    </div>;
}

export default function ContentOverview({overview}) {
    return overview?.trim() ? <ExpandableOverview key={overview} overview={overview} /> : null;
}
