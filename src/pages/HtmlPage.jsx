import React from 'react';
import { Container } from 'react-bootstrap';
const HtmlPage = () => {
  return (
    <Container className="my-5">
      <h1 className="text-center">HTML: El esqueleto de la web</h1>
      <>
        <p className="lead">
          El aprendizaje de HTML ha sido fundamental. Antes pensaba que era solo para texto, pero he descubierto el poder de las etiquetas semánticas como <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, y <code>&lt;footer&gt;</code>. Usar la etiqueta <code>&lt;section&gt;</code> para agrupar contenido relacionado es una práctica que mejora la organización del código y, sobre todo, la <strong>accesibilidad</strong> para los lectores de pantalla. También he aprendido la importancia de los atributos <code>alt</code> en las imágenes para describir su contenido, lo cual es crucial. En lugar de usar <code>&lt;div&gt;</code> para todo, ahora sé que cada etiqueta tiene un propósito específico.
        </p>
        <p className="lead">
          El uso correcto de <code>&lt;h1&gt;</code> a <code>&lt;h6&gt;</code> no solo mejora la estética, sino que también organiza la jerarquía del contenido, permitiendo a los motores de búsqueda entender mejor la estructura de la página. El manejo de formularios con <code>&lt;form&gt;</code> e <code>&lt;input&gt;</code> es otra área clave.
        </p>
      </>
      <h3>Ejemplo de código</h3>
      <div className="code-example">
        <pre>
          <code>
            {`<main role="main">
  <article>
    <h1>Mi primer artículo semántico</h1>
    <section>
      <h2>Introducción</h2>
      <p>Este es un párrafo de introducción. Utilizo la etiqueta <p> para párrafos.</p>
    </section>
    <figure>
      <img src="imagen.jpg" alt="Descripción de la imagen para accesibilidad" />
      <figcaption>Leyenda que describe la imagen. </figcaption>
    </figure>
  </article>
</main>`}
          </code>
        </pre>
      </div>
    </Container>
  );
};

export default HtmlPage;