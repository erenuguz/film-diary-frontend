import CatalogSort from '@/components/ui/catalog-filters/catalog-sort/CatalogSort';
import catalogSortGroups from '@/features/catalog/data/catalogSortGroups';
import './DiscoverSort.css';

export default function DiscoverSort({value, onChange, disabled, weeklyAvailable}) {
    const groups = catalogSortGroups.map((group) =>
        group.title === 'Popülerlik' && !weeklyAvailable
            ? {
                ...group,
                note: 'Haftalık trendler filtreler kapalıyken gösterilir.',
                options: group.options.map((option) => ({
                    ...option,
                    disabled: option.value === 'popular-week',
                })),
            }
            : group,
    );

    return <CatalogSort value={value} onChange={onChange} disabled={disabled} groups={groups} />;
}
