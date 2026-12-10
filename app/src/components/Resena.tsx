export function Resena({ nombre, texto, estrellas }: { nombre: string; texto: string; estrellas: number }) {
  return (
    <figure className="resena">
      <span className="estrellas" role="img" aria-label={`${estrellas} de 5 estrellas`}>
        {Array.from({ length: 5 }, (_, index) => (
          <svg key={index} aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill={index < estrellas ? "currentColor" : "none"}>
            <path d="m12 2 3 6.2 6.9 1-5 4.8 1.2 6.9-6.1-3.3-6.1 3.3 1.2-6.9-5-4.8 6.9-1z" />
          </svg>
        ))}
      </span>
      <blockquote>{texto}</blockquote>
      <figcaption>{nombre}</figcaption>
    </figure>
  );
}
