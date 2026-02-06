import './Products.css'

export default function Products({ products, onAdd }) {
  return (
    <div className="products-panel">
      {products.map((product) => (
        <div onClick={() => onAdd(product.id)} key={product.id} className="product-card">
          {product.name}
        </div>
      ))}
    </div>
  );
}
