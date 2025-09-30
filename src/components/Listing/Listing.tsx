import { IProduct } from "../../types/interfaces";
import ProductCard from "../ProductCard/ProductCard";

interface IProps {
  items: IProduct[];
}

const Listing = ({ items }: IProps) => {

  return (
    <div className="container">
      <div className="product-grid">
        {items.map(product => product.title && <ProductCard productInfo={product} key={product.listing_id} />)}
      </div>
    </div>
  )
}

export default Listing
