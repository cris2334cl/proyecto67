import Carousel from '../components/Carousel';

const products = [
  { id: 1, name: 'Camiseta básica', price: '$1900.00 usd', img: '/images/polera10.png' },
  { id: 2, name: 'Sudadera', price: '$3999.99 usd', img: '/images/poleron10.png' },
  { id: 3, name: 'Pantalones', price: '$2999.99 usd', img: '/images/pantalon10.png' },
  { id: 4, name: 'Nike Air Mag', price: '$3444.99 usd', img: '/images/airmag.jpg' },
  { id: 5, name: 'Poleron Drip', price: '$4999.99 usd', img: '/images/poleronSosadrip.jpg' },
  { id: 6, name: 'Accesorios', price: '$999.99 usd', img: '/images/cadenadrip.jpg' }
];

export default function Home() {
  return (
    <main>
      <Carousel />
      <section className="hero">
        <div className="container hero-inner">
          <h2>EPSTEIN STORE</h2>
          <p>Estilos cómodos y sostenibles para el día a día.</p>
          <a className="btn" href="#">Comprar ahora</a>
        </div>
      </section>

      <section className="products container">
        <h3>Productos destacados</h3>
        <div className="grid">
          {products.map((p) => (
            <article className="card" key={p.id}>
              <img src={p.img} alt={p.name} />
              <h4>{p.name}</h4>
              <p className="price">{p.price}</p>
              <button className="btn ghost">Añadir</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}