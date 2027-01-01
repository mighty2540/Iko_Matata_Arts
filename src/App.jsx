import ProductList from "../components/ProductList";
import products from "../data/Products";

function App(){

  return(
    <div>
      <ProductList products={products} />

    </div>
  )
}

export default App;