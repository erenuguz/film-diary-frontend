import './SidebarToggle.css';

export default function SidebarToggle({expanded, onToggle}) {
    return <button type="button" className="discover-sidebar-toggle" aria-expanded={expanded} onClick={onToggle}>{expanded ? 'Filtreleri gizle' : 'Filtreleri göster'}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button>;
}
