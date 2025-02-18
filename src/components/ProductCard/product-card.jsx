import Link from "next/link";

export default function ProductCard({ producto }) {
  return (
    <div className="producto-card">
      <h3>{producto.nombre}</h3>
      <p>{producto.precio}</p>
      <Link href={`/productos/${producto.id}`}>Ver Detalles</Link>
    </div>
  );
}
