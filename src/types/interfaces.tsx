export interface IProduct {
  listing_id: number;
  url: string;
  MainImage: IProductImage;
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
}

export interface IProductImage {
  url_570xN: string;
}