import './ContentLeadCredits.css';

export default function ContentLeadCredits({contentType, leadNames = []}) {
    if (leadNames.length === 0) return null;

    const initials = leadNames[0]?.trim().split(/\s+/).slice(0, 2)
        .map((part) => part[0]).join('').toLocaleUpperCase('tr-TR');

    return (
        <div className="content-summary__lead">
            <span className="content-summary__lead-mark" aria-hidden="true">
                {initials}
            </span>
            <p>
                <span>{contentType === 'series' ? 'Yaratıcı' : 'Yönetmen'}</span>
                <strong>{leadNames.join(', ')}</strong>
            </p>
        </div>
    );
}
