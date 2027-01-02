export default function ReportedText({reportedBody, body, bodyLabel = 'Güncel metin'}) {
    return (
        <div className="moderation-page__text">
            <p>{reportedBody ?? body}</p>
            {reportedBody != null && body !== reportedBody && (
                <>
                    <strong>{bodyLabel}</strong>
                    <p>{body}</p>
                </>
            )}
        </div>
    );
}
