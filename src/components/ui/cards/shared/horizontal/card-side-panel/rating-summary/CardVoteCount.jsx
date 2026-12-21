const numberFormat = new Intl.NumberFormat('tr-TR');

export default function CardVoteCount({voteCount}) {
    return <p>{numberFormat.format(voteCount)} değerlendirme</p>;
}
