import product from './product';
import productImg from './product.png';

const Image = () => {
  return <img src={productImg} alt={product.name} className="product-image-img" />;
};

export default Image;
