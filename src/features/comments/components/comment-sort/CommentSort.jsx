import CatalogSort from '@/components/ui/catalog-filters/catalog-sort/CatalogSort';

const groups = [
    {title: 'En yeni', options: [{value: 'latest', label: 'En yeni'}]},
    {title: 'En eski', options: [{value: 'oldest', label: 'En eski'}]},
    {title: 'En çok beğenilen', options: [{value: 'popular', label: 'En çok beğenilen'}]},
];

export default function CommentSort({value, onChange}) {
    return <CatalogSort value={value} onChange={onChange} groups={groups} />;
}
