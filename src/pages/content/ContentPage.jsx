import './ContentPage.css';

export default function ContentPage({contentType}) {
    const isMovie = contentType === 'movie';

    return (
        <section className="content-page">
            <div className="content-page__inner">
                <header className="content-page__header">
                    <span className="content-page__type">
                        {isMovie ? 'Film' : 'Dizi'}
                    </span>

                    <h1>İçerik ayrıntıları</h1>
                </header>
            </div>
        </section>
    );
}
