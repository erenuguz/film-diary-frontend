import {NavLink} from 'react-router';
import collectionTabs from '@/features/collection/data/collectionTabs';
import './CollectionTabs.css';

export default function CollectionTabs() {
    return (
        <nav className="collection-tabs" aria-label="Koleksiyonum">
            <ul className="collection-tabs__list">
                {collectionTabs.map(({id, label, href}) => (
                    <li key={id}>
                        <NavLink className="collection-tabs__link" to={href} end={id !== 'lists'}>
                            {label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
