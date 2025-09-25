import React from 'react';
import { Container } from 'react-bootstrap';
import monkey from '../assets/monkey.png'; 

const HomePage = () => {
  return (
    <Container className="my-5 page-fade-in text-center">
      <h1>¡Hola! Bienvenido a mi portafolio</h1>
      <p className="lead">
        Este sitio es un proyecto personal donde demuestro mis habilidades en desarrollo web,
        desde lo más básico como HTML y CSS, hasta frameworks modernos como React.
      </p>
      
      <img 
        src={monkey} 
        alt="Una ilustración de un desarrollador web frente a un ordenador" 
        className="img-fluid my-4" 
        style={{ maxWidth: '400px' }}
      />

      <hr />
      <p>
        Usa el menú de navegación para explorar las diferentes secciones y aprender un poco
        sobre mi experiencia con cada tecnología.
      </p>
    </Container>
  );
};

export default HomePage;