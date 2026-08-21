import ProductCard from "./Products";
import React from 'react'


const Categorysection = ({ title, category, products }) => {
  return (
   <div>
      <h2>{title}</h2>
      <div className="products-container">
        {products
          .filter((item) => item.category === category)
          .map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
      </div>
    </div>
  )
}

export default Categorysection

      