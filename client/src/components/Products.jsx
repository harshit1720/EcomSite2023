import styled from "styled-components";
import { popularProducts } from "../data";
import Product from "./Product";
import { useEffect, useState } from "react";
import axios from "axios"
import Cards from "./Cards";

const Container = styled.div`
    padding: 20px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
`;

const Products = ({cat , filters , sort}) => {
  
    const [products , setProducts] = useState([]);
    const [filteredProducts , setFilteredProducts] = useState([]);

    useEffect(() => {
      const getProducts = async () => {
        try {
          const res = await axios.get(
            
               `http://localhost:8000/api/products?category=${cat}`
              
          );
          setProducts(res.data);
          console.log(res);
        } catch (err) {
          console.log(err)
        }
      };
      getProducts();
    }, [cat]);

    useEffect(() => {
      console.log("products", products);
      
    
      
    
      
    
    }, [products, cat, filters]);
    

  return (
    <Container>
     <Container>
      
    </Container>
    <Cards />
    {/*Array.isArray(products) && products.map((item) => (
      <Product
        item={item}
        key={item._id}
        img={item.img}  // add this line to fetch the img property
      />
    ))*/}
  </Container>
  );
};

export default Products;