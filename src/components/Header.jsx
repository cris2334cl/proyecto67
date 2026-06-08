import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState({ text: '', ok: true });
  const formRef = useRef(null);

  useEffect(() => {
    const cur = JSON.parse(localStorage.getItem('currentUser'));
    if (cur) setUser(cur);
  }, []);

  const hashPasswordLocal = async (password) => {
    const enc = new TextEncoder();
    const buf = await crypto.subtle.digest('SHA-256', enc.encode(password));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim().toLowerCase();
    const password = e.target.password.value;

    if (!email || !password) {
      setMessage({ text: 'Completa correo y contraseña.', ok: false });
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(u => u.email === email);
    if (!foundUser) {
      setMessage({ text: 'Usuario no encontrado.', ok: false });
      return;
    }

    try {
      const hash = await hashPasswordLocal(password);
      if (hash !== foundUser.passwordHash) {
        setMessage({ text: 'Contraseña incorrecta.', ok: false });
        return;
      }

      const loggedUser = { name: foundUser.name, email: foundUser.email };
      localStorage.setItem('currentUser', JSON.stringify(loggedUser));
      setUser(loggedUser);
      setIsOpen(false);
      setMessage({ text: '', ok: true });
      formRef.current.reset();
    } catch (err) {
      setMessage({ text: 'Error al iniciar sesión.', ok: false });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    setIsOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="login-area" onMouseLeave={() => setIsOpen(false)}>
          <button 
            className={`btn ${user ? '' : 'ghost'}`} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {user ? user.name : 'Iniciar sesión'}
          </button>
          
          <div className="login-box" aria-hidden={!isOpen} style={{ display: isOpen ? 'block' : 'none' }}>
            {!user ? (
              <form className="login-form" autoComplete="off" onSubmit={handleLogin} ref={formRef}>
                <label htmlFor="login-email">Correo</label>
                <input id="login-email" name="email" type="email" required />
                <label htmlFor="login-password">Contraseña</label>
                <input id="login-password" name="password" type="password" required />
                <button className="btn" type="submit">Entrar</button>
                {message.text && (
                  <p className="muted" style={{ color: message.ok ? 'green' : 'crimson' }}>
                    {message.text}
                  </p>
                )}
              </form>
            ) : (
              <button className="btn ghost" type="button" onClick={handleLogout} style={{width: '100%'}}>
                Cerrar sesión
              </button>
            )}
          </div>
        </div>
        <h1 className="logo">ModaQ</h1>
        <nav>
          <ul className="nav">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/">Mujeres</Link></li>
            <li><Link to="/">Hombres</Link></li>
            <li><Link to="/registro">Registrarse</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}