import CollectionProfile from './components/collection-profile/CollectionProfile';
import CollectionTabs from './components/collection-tabs/CollectionTabs';
import './CollectionHeader.css';

export default function CollectionHeader({displayName}) {
    return (
        <header className="collection-header">
            <CollectionProfile displayName={displayName} />
            <CollectionTabs />
        </header>
    );
}
