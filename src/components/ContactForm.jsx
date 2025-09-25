import React, { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';

const ContactForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        let newErrors = {};
        if (formData.name.length < 3) {
            newErrors.name = 'El nombre es requerido y debe tener al menos 3 caracteres.';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'El formato del correo electrónico no es válido.';
        }
        if (formData.phone && !/^[0-9\s+]+$/.test(formData.phone)) {
            newErrors.phone = 'El teléfono solo debe contener números. Puedes incluir el símbolo "+" al inicio.';
        }
        return newErrors;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Limpiar errores al escribir para una mejor experiencia de usuario
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length === 0) {
            console.log('Formulario enviado:', formData);
            setSubmitted(true);
            setErrors({}); // Limpiar errores
            setFormData({ name: '', email: '', phone: '', message: '' }); // Limpiar campos
        } else {
            setErrors(newErrors);
            setSubmitted(false);
        }
    };

    return (
        <Container className="my-5 page-fade-in">
            <h1 className="text-center">Contacto</h1>
            <Form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm">
                {submitted && (
                    <div className="alert alert-success" role="alert" aria-live="polite">
                        Su información ha sido enviada.
                    </div>
                )}
                <Form.Group className="mb-3" controlId="formName">
                    <Form.Label>Nombre</Form.Label>
                    <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        isInvalid={!!errors.name}
                        aria-required="true"
                    />
                    <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Correo</Form.Label>
                    <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        isInvalid={!!errors.email}
                        aria-required="true"
                    />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPhone">
                    <Form.Label>Número de teléfono</Form.Label>
                    <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        isInvalid={!!errors.phone}
                        aria-describedby="phoneHelp"
                    />
                    <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                    <small id="phoneHelp" className="form-text text-muted">
                        Solo se permiten números.
                    </small>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formMessage">
                    <Form.Label>Mensaje (opcional)</Form.Label>
                    <Form.Control
                        as="textarea"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                    />
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100">
                    Enviar
                </Button>
            </Form>
        </Container>
    );
};

export default ContactForm;