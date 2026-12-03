import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function Product({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((error) => console.error('Unable to load product:', error));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const handleAddToCart = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div>
      <div className="d-flex justify-content-between mb-3">
        <Link to="/home" className="btn btn-outline-secondary">← Back</Link>
        <Link to="/cart" className="btn btn-dark">Go to Cart</Link>
      </div>
      <div className="row">
        <div className="col-md-5 text-center">
          <img src={product.image} alt={product.title} className="img-fluid" style={{ maxHeight: '400px' }} />
        </div>
        <div className="col-md-7">
          <h3>{product.title}</h3>
          <p className="text-muted text-capitalize">{product.category}</p>
          <h4>${product.price}</h4>
          <p>{product.description}</p>
          <button className="btn btn-success" onClick={handleAddToCart}>
            {added ? 'Added to Cart ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;
