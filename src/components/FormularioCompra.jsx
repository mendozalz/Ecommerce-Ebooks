
// src/components/FormularioCompra.jsx
import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

// Este es un componente de React, renderizado en el cliente.
// La directiva "use client" es crucial para que Astro lo hidrate.
export default function FormularioCompra({ libroTitulo }) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    pais: '',
    libro: libroTitulo,
  });
  const [status, setStatus] = useState(''); // Para mostrar mensajes de éxito/error

  // Inicializamos EmailJS con la Public Key al cargar el componente
  useEffect(() => {
    emailjs.init("-EjwV9IpGSx80uQNq");
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Enviando...');

    // 1. Enviar datos a Google Sheets (como antes)
    try {
      await fetch('https://script.google.com/macros/s/AKfycbyTA6KGAGIMtzK4R-WQX6gZj9c2PO49rAGjRVHNwsdl0ucBhzYAb2jE6vLbDbZfPCn6/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        redirect: "follow"
      });
    } catch (error) {
      console.error('Error al enviar a Google Sheets:', error);
      setStatus(`Hubo un problema al registrar tu pedido. Por favor, inténtalo de nuevo.`);
      return; // Detener si falla el guardado en la hoja
    }

    // 2. Enviar correo electrónico con EmailJS
    try {
      const templateParams = {
        to_name: formData.nombre,
        to_email: formData.email,
        libro_titulo: formData.libro,
      };

      await emailjs.send('service_ebooks_mendozalz', 'template_hoo30i5', templateParams);

      setStatus(`¡Gracias, ${formData.nombre}! Hemos recibido tu pedido. Revisa tu correo para ver las instrucciones de pago.`);
      setFormData({ nombre: '', email: '', pais: '', libro: libroTitulo });

    } catch (error) {
      console.error('Error al enviar el correo:', error);
      // El dato ya se guardó en Sheets, así que informamos al usuario que revise de todas formas.
      setStatus(`Tu pedido fue registrado, pero hubo un error al enviar el correo de instrucciones. Por favor, contáctanos.`);
    }
  };

  if (status.startsWith('¡Gracias')) {
    return (
      <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg" role="alert">
        <p className="font-bold">¡Éxito!</p>
        <p>{status}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-gray-50 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold text-center mb-4">Formulario de Compra</h3>
      <div>
        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">Nombre Completo</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <div>
        <label htmlFor="pais" className="block text-sm font-medium text-gray-700">País</label>
        <input
          type="text"
          id="pais"
          name="pais"
          value={formData.pais}
          onChange={handleChange}
          required
          className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Libro Seleccionado</label>
        <input
          type="text"
          value={formData.libro}
          readOnly
          className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm"
        />
      </div>
      <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
        {status === 'Enviando...' ? 'Procesando...' : 'Confirmar Pedido'}
      </button>
      {status && !status.startsWith('¡Gracias') && <p className="text-center text-sm text-gray-500 mt-2">{status}</p>}
    </form>
  );
}
