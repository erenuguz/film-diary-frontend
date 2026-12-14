export default function SidebarPanel({id, title, preview = false, children}) {
    return (
        <section className="content-sidebar-panel" aria-labelledby={id}>
            <header className="content-sidebar-panel__heading">
                <h2 id={id}>{title}</h2>
                {preview && <span className="content-sidebar-panel__badge">Önizleme</span>}
            </header>
            {children}
        </section>
    );
}
