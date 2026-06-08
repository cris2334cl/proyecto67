import { useState } from 'react';

export default function ContactWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState({ text: '', ok: true });

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim().toLowerCase();
    const msg = e.target.message.value.trim();

    if (!name || !email || !msg) {
      setMessage({ text: 'Por favor completa todos los campos.', ok: false });
      return;
    }
    
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setMessage({ text: 'Correo inválido.', ok: false });
      return;
    }

    const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    contacts.push({ name, email, message: msg, createdAt: Date.now() });
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    setMessage({ text: 'Mensaje enviado. Gracias.', ok: true });
    e.target.reset();
  };

  return (
    <section id="contactWidget" className={`contact container ${isOpen ? 'open' : ''}`} aria-live="polite">
      <div className="contact-header">
        <button 
          className="contact-toggle" 
          aria-expanded={isOpen} 
          onClick={() => setIsOpen(!isOpen)}
        >
          Contacto
        </button>
      </div>
      <div className="contact-body" style={{ maxHeight: isOpen ? '70vh' : '0', overflow: 'hidden' }}>
        <h3>Contáctanos</h3>
        <form className="contact-form" autoComplete="off" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contact-name">Nombre</label>
            <input id="contact-name" name="name" type="text" required />
          </div>
          <div className="form-group">
            <label htmlFor="contact-email">Correo</label>
            <input id="contact-email" name="email" type="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="contact-message">Mensaje</label>
            <textarea id="contact-message" name="message" rows="5" required></textarea>
          </div>
          <button className="btn" type="submit">Enviar</button>
          {message.text && (
            <p className="muted" style={{ color: message.ok ? 'green' : 'crimson' }}>{message.text}</p>
          )}
        </form>
      </div>
    </section>
  );
}