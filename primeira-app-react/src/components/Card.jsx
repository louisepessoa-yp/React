function Card({ titulo, texto }) {
  return (
    <article className="card">
      <h2>{titulo}</h2>
      <p>{texto}</p>
    </article>
  )
}

export default Card