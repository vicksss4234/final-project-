
import React from 'react';
import { Container } from 'react-bootstrap';

const JsPage = () => {
  return (
    <Container className="my-5 page-fade-in">
      <h1 className="text-center">JavaScript: El motor de la interactividad</h1>
      <p className="lead">
        Mi entendimiento de JavaScript ha pasado de ser una herramienta para validaciones simples a ser la fuerza impulsora de la interactividad en la web. He aprendido a manejar el **DOM** para modificar el contenido y los estilos de la página dinámicamente en respuesta a acciones del usuario, como clics o envíos de formularios. El manejo de **eventos** (`addEventListener`) y el concepto de "event bubbling" han sido clave para crear funcionalidades más robustas, como el menú hamburguesa que implementé.
      </p>
      <p className="lead">
        Además, he explorado las **funciones asíncronas** con `async/await` y las `Promesas`, lo cual es fundamental para manejar peticiones a APIs sin bloquear la interfaz. Esto me ha permitido pensar en cómo interactuar con datos externos de manera más eficiente. Entender JavaScript como un lenguaje de programación con tipos de datos, estructuras de control y funciones de orden superior me ha abierto la puerta a frameworks más complejos.
      </p>

      <h3>Ejemplo de código: Manejo de eventos</h3>
      <div className="code-example">
        <pre>
          <code>
            {`// Funcionalidad para un botón de "volver arriba"
const backToTopBtn = document.getElementById('backToTop');

// Oculta/muestra el botón según el scroll
window.addEventListener('scroll', () => {
  // Muestra el botón cuando el scroll es mayor a 300px
  if (window.scrollY > 300) {
    backToTopBtn.style.display = 'block';
  } else {
    backToTopBtn.style.display = 'none';
  }
});

// Desplazamiento suave al hacer clic
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // Desplazamiento suave para mejor UX
  });
});`}
          </code>
        </pre>
      </div>
    </Container>
  );
};

export default JsPage;