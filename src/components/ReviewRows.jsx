const quote = (r) => r.quote ?? r.text;

export function ReviewRows({ reviews }) {
  const half = Math.ceil(reviews.length / 2);
  const rows = reviews.length > 3 ? [reviews.slice(0, half), reviews.slice(half)] : [reviews, [...reviews].reverse()];
  return rows.map((row, i) => (
    <div className="rev" key={i}>
      <div className="rev__track">
        {[...row, ...row, ...row, ...row].map((r, j) => (
          <blockquote key={j} aria-hidden={j >= row.length}>
            “{quote(r)}”
            <cite>{[r.name, r.place ?? r.location].filter(Boolean).join(' · ')}</cite>
          </blockquote>
        ))}
      </div>
    </div>
  ));
}
