import React from 'react';
import { Container } from 'react-bootstrap';

const CssPage = () => {
  return (
    <Container className="my-5 page-fade-in">
      <h1 className="text-center">CSS: El arte de estilizar la web</h1>
      <p className="lead">
        Mi experiencia con CSS ha sido un viaje interesante. Al principio, lo veía solo como una forma de dar color y tamaño a las cosas, pero me ha sorprendido lo potente que es para crear diseños increíbles que se adaptan a cualquier pantalla. Por ejemplo, aprender a usar **Flexbox** y **CSS Grid** me cambió por completo la forma de trabajar. Ahora puedo organizar los elementos de una página de manera mucho más simple, sin las viejas complicaciones de antes. Además, usar mis propias **variables CSS** me ha ayudado a mantener todo superorganizado y a hacer cambios de diseño muy rápido.
      </p>
      <p className="lead">
        También he aprendido que los pequeños detalles realmente importan. Algo tan simple como una **transición** suave o una animación en un botón puede hacer que una página se sienta más pulida y profesional. Son esos toques sutiles los que elevan un sitio de ser simplemente funcional a ofrecer una experiencia de usuario mucho más agradable.
      </p>

      <h3>Ejemplo de código: Flexbox y variables</h3>
      <div className="code-example">
        <pre>
          <code>
            {`/* src/styles.css */
:root {
  --primary-color: #34495e; /* Este es mi color principal, fácil de cambiar en un solo lugar */
  --spacing-unit: 1rem; /* Una unidad de espacio para mantener la consistencia */
}

.flex-container {
  display: flex; /* ¡La magia comienza aquí! Esto activa Flexbox */
  justify-content: space-between; /* Para distribuir el espacio equitativamente entre los elementos */
  align-items: center; /* Para que todo se vea bien alineado verticalmente */
  padding: var(--spacing-unit);
}

.flex-item {
  background-color: var(--primary-color);
  color: white;
  padding: var(--spacing-unit);
  margin: var(--spacing-unit);
  border-radius: 8px;
  transition: transform 0.3s ease; /* ¡Esta es mi animación favorita! Es una transición suave */
}

.flex-item:hover {
  transform: translateY(-5px); /* Un pequeño "salto" al pasar el mouse por encima */
}
`}
          </code>
        </pre>
      </div>

      <h3>Ejemplo de código: Animación simple con CSS</h3>
      <div className="code-example">
        <pre>
          <code>
            {`/* Animación para que las secciones aparezcan suavemente al cargar la página */
.page-fade-in {
  animation: fadeIn 1s ease-in-out; /* Aplica la animación 'fadeIn' por 1 segundo */
}

@keyframes fadeIn {
  from { opacity: 0; } /* El punto de inicio: totalmente transparente */
  to { opacity: 1; } /* El punto final: totalmente visible */
}
`}
          </code>
        </pre>
      </div>
    </Container>
  );
};

export default CssPage;