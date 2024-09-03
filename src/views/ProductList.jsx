import {productLists} from '../utils/constants'
import {Link} from 'react-router-dom';
const ProductList = () => {
  return (
    <>
      <div>Product List</div>
      <ul>
        {productLists.map((products, index)=> (
          <li key={index}>
            <Link to={`/products/${products.productPath}`}>{products.product}</Link>
          </li>
        ))}
      </ul>
      
    </>
  )
}

export default ProductList