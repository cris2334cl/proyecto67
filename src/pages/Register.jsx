import { useState } from 'react';

export default function Register() {
  const [message, setMessage] = useState({ text: '', ok: true });

  const hashPassword = async (password) => {
    const enc = new TextEncoder();
    const buf = await crypto.subtle.digest('SHA-256', enc.encode(password));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim().toLowerCase();
    const password = e.target.password.value;
    const confirm = e.target.confirm.value;

    if (!name || !email || !password || !confirm) {
      setMessage({ text: 'Por favor completa todos los campos.', ok: false });
      return;
    }
    if (password.length < 6) {
      setMessage({ text: 'La contraseña debe tener al menos 6 caracteres.', ok: false });
      return;
    }
    if (password !== confirm) {
      setMessage({ text: 'Las contraseñas no coinciden.', ok: false });
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(u => u.email === email)) {
      setMessage({ text: 'Ya existe una cuenta con ese correo.', ok: false });
      return;
    }

    try {
      const hash = await hashPassword(password);
      users.push({ name, email, passwordHash: hash, createdAt: Date.now() });
      localStorage.setItem('users', JSON.stringify(users));
      
      setMessage({ text: 'Registro completado. ¡Inicia sesión en la barra superior!', ok: true });
      e.target.reset();
    } catch (err) {
      setMessage({ text: 'Error al registrar. Intenta de nuevo.', ok: false });
    }
  };

  return (
    <main>
      <section className="register container">
        <h3>Registro de usuario</h3>
        <form className="register-form" autoComplete="off" onSubmit={handleRegister}>
          <div className="form-group">
            <label htmlFor="name">Nombre</label>
            <input id="name" name="name" type="text" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" name="email" type="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input id="password" name="password" type="password" minLength="6" required />
          </div>
          <div className="form-group">
            <label htmlFor="confirm">Confirmar contraseña</label>
            <input id="confirm" name="confirm" type="password" minLength="6" required />
          </div>
          <button className="btn" type="submit">Registrar</button>
          {message.text && (
            <p className="muted" style={{ color: message.ok ? 'green' : 'crimson' }}>{message.text}</p>
          )}
        </form>
      </section>
    </main>
  );
}