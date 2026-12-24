import React, {useState, useEffect } from 'react'

const DataFetching =  () => {

    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError]  = useState(null);

    useEffect(() => {
         const fetchData = async () => {
            try{
        const response = await fetch("https://dummyjson.com/products")
     if(!response.ok){
        throw new Error("response not ok")
     }
      const data = await response.json();
     const products = data.products.map((item) =>( {title: item.title, price: item.price}))
     setProduct(products)
         }
         catch (error){
            setError(error.message)
    }
finally {
    setLoading(false)
}}
   
fetchData();
    }, []);
    
   
  return (
    <div>
        <h2>Products List</h2>
        <ul>
            {
                product.map((item, index) => (
                    <li key={index}> {item.title} : ${item.price}</li>
                ))
            }
        </ul>
    </div>
  )
}

export default DataFetching




