import {useState} from 'react';
import DiscoverHeading from './components/heading/DiscoverHeading';
import DiscoverTabs from './components/tabs/DiscoverTabs';
import DiscoverSidebar from './components/sidebar/DiscoverSidebar';
import DiscoverResults from './components/results/DiscoverResults';
import './DiscoverPage.css';

export default function DiscoverPage() {
    const [category, setCategory] = useState('movie');
    const [query, setQuery] = useState('');

    return (
        <section className="discover" aria-labelledby="discover-title">
            <div className="discover__inner">
                <DiscoverHeading query={query} onQueryChange={setQuery} />
                <DiscoverTabs
                    category={category}
                    onCategoryChange={setCategory}
                />
                <div className="discover__layout">
                    <DiscoverSidebar
                        onClear={() => setQuery('')}
                        canClear={Boolean(query)}
                    />
                    <DiscoverResults
                        key={JSON.stringify([category, query.trim()])}
                        category={category}
                        query={query}
                        onClear={() => setQuery('')}
                    />
                </div>
            </div>
        </section>
    );
}
