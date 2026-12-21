import Button from '@/components/ui/button/Button';
import {categoryOptions} from '@/pages/discover/data/discoverOptions';
import './DiscoverTabs.css';

export default function DiscoverTabs({category, onCategoryChange}) {
    return (
        <div className="discover-tabs" role="group" aria-label="İçerik türü">
            {categoryOptions.map((option) => (
                <Button
                    size="small"
                    variant="ghost"
                    key={option.value}
                    type="button"
                    className="discover-tabs__button"
                    aria-pressed={category === option.value}
                    onClick={() => onCategoryChange(option.value)}
                >
                    {option.label}
                </Button>
            ))}
        </div>
    );
}
