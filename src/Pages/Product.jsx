import React, { useContext } from 'react'
import { ShopContext} from '../Context/ShopContext'
import { useParams } from 'react-router-dom';
import Breadcrum from '../Components/Breadcrums/Breadcrum';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';

const Product = () => {
  const {all_product}= useContext(ShopContext);
  const {productId} = useParams();//used to get the product id
  const product = all_product.find((e)=> e.id === Number(productId));//we will store prodect in the var & display in our product page
  //we have product id in string format and e.id is in number format therefor convert the productId in number
  if (!product) {
    return <h2>Product not found</h2>;
  }
  return (
    <div>
        <Breadcrum product={product}/>
        <ProductDisplay product={product}/>
        <DescriptionBox/>
        <RelatedProducts />
    </div>
  )
}

export default Product