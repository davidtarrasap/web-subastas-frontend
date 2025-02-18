import ProductoCard from "@/components/ProductCard/product-card";

const productos = [
  { id: 1, nombre: "Reloj Rolex", precio: "5000 EUR" },
  { id: 2, nombre: "Zapatillas Nike", precio: "120 EUR" },
];

export default function Home() {
  return (
    <div>
      <h1>Bienvenido a Subastas Aesthetic</h1>
      <div className="productos-container">
        {productos.map((prod) => (
          <ProductoCard key={prod.id} producto={prod} />
        ))}
      </div>
    </div>
  );
}
