import { IProduct } from "../../types/interfaces";

interface IProps {
  productInfo: IProduct;
}

const ProductCard = ({ productInfo }: IProps) => {

  function createStockClass(quantity: number): string {
    let stockClass = '';
    if (quantity) {
      switch (true) {
        case quantity > 20:
          stockClass = 'stock-high';
          break;
        case quantity > 10:
          stockClass = 'stock-medium';
          break;
        default:
          stockClass = 'stock-low';
          break;
      }
    }
    return stockClass;
  }

  function getCurrencySign(code: string): string {
    let sign = 'CAD ';

    switch (code) {
      case 'USD':
        sign = '$';
        break;
      case 'EUR':
        sign = '€';
        break;
      case 'GBP':
        sign = '£';
    }
    return sign;
  }

  return (
    <div className="product-card">
      <img src={productInfo.MainImage && productInfo.MainImage.url_570xN} alt="Lodolite Quartz Rutile Gemstone" className="product-image" />
        <div className="product-info">
            <h3 className="product-title">{productInfo.title.length > 50 ? `${productInfo.title.slice(0, 50)}...` : productInfo.title}</h3>
            <div className="price-container">
                <div className="product-price">{`${getCurrencySign(productInfo.currency_code)}${productInfo.price}`}</div>
                <span className={`stock-badge ${() => createStockClass(productInfo.quantity)}`}>{productInfo.quantity} left</span>
            </div>
        </div>
    </div>
  )
};

export default ProductCard;
