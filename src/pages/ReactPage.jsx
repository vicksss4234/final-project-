
import React from 'react';
import { Container } from 'react-bootstrap';

const ReactPage = () => {
  return (
    <Container className="my-5 page-fade-in">
      <h1 className="text-center">React: Construyendo interfaces con componentes</h1>
      <p className="lead">
        El salto a React ha sido uno de los más significativos en mi aprendizaje. Me ha enseñado a pensar en la interfaz de usuario no como páginas estáticas, sino como una colección de **componentes** reutilizables. Este enfoque modular simplifica el desarrollo y el mantenimiento del código, ya que cada componente tiene su propia lógica y estado. El uso de **props** para pasar datos de un componente padre a un hijo me ha parecido una forma muy clara y controlada de manejar el flujo de información.
      </p>
      <p className="lead">
        Los **Hooks**, como `useState` y `useEffect`, han sido fundamentales para añadir interactividad y gestionar el ciclo de vida de los componentes sin necesidad de clases. `useState` me permite crear estados dinámicos, por ejemplo, para mostrar un menú o manejar la validación de un formulario, mientras que `useEffect` me ayuda a gestionar efectos secundarios, como la carga de datos o la suscripción a eventos. Integrar Bootstrap con React también ha demostrado ser una forma eficiente de maquetar con consistencia visual.
      </p>

      <h3>Ejemplo de código: Componente con estado (`useState`)</h3>
      <div className="code-example">
        <pre>
          <code>
            {`import React, { useState } from 'react';
import { Button } from 'react-bootstrap';

function Contador() {
  // useState es un hook para añadir estado a un componente
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    // La función de actualización de estado
    setContador(contador + 1);
  };

  return (
    <div>
      <p>Has hecho clic {contador} veces.</p>
      <Button onClick={incrementar}>
        Haz clic aquí
      </Button>
    </div>
  );
}

export default Contador;`}
          </code>
        </pre>
      </div>
    </Container>
  );
};

export default ReactPage;