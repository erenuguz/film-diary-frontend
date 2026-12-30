import SearchField from '@/components/ui/search-field/SearchField';

export default function DiscoverSearch({value, onChange}) {
    return (
        <SearchField
            name="discover-search"
            label="Keşfet içinde film veya dizi ara"
            placeholder="Film ya da dizi ara..."
            value={value}
            onChange={onChange}
        />
    );
}
