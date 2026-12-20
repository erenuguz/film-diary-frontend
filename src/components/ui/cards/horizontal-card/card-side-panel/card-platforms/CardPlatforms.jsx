export default function CardPlatforms({providerList}) {
    if (!providerList) return null;

    return (
        <div className="card-side-panel__platforms">
            <p>Platformlar</p>
            {providerList}
        </div>
    );
}
