import Listing from "../components/Listing/Listing";
import { IProduct } from "../types/interfaces";
import data from '../assets/etsy.json';

const MainPage = () => {
  const items: IProduct[] = data as IProduct[] || [];

  return (
    <div className='main'>
        <h1>Список предложений</h1>
        <Listing items={items} />
    </div>
  )
};

export default MainPage;
