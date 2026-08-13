import React, {use, useContext, useState, useEffect} from 'react'
import Title from './Title';
import Card from './Card';
import { shopDataContext } from '../context/ShopContext';

const RelatedProduct = ({category, subCategory, currentProductId}) => {

    let {products} = useContext(shopDataContext);
    let [realted, setRealted] = useState([]);
    
    useEffect(()=>{
       if(products.length > 0) {

        let productsCopy = products.slice();
        productsCopy = productsCopy.filter((item) => category === item.category)
        productsCopy = productsCopy.filter((item) => subCategory === item.subCategory)
        productsCopy = productsCopy.filter((item) => item._id !== currentProductId)
        setRealted(productsCopy.slice(0,4));
       }
    },[products, category, subCategory, currentProductId])

  return (
    <div className='my-[130px] md:my-[40px] md:px-[60px]'>
      <div className='ml-[20px] lg:ml-[80px]'>
        <Title text1={"RELATED"} text2={"PRODUCTS"} />
      </div>
      <div className='w-[100%] mt-[30px] flex items-center justify-center flex-wrap gap-[50px]'>
        {
            realted.map((item, index) => (
                <Card key={item._id} name={item.name} id={item._id} price={item.price} image={item.image1} />
            ))
        }
      </div>
    </div>
  )
}

export default RelatedProduct
