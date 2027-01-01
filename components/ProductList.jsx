import ProductCard from "./ProductCard";

function ProductList({products}){
    return(
        <div className="productlist">
            {products.map(product => (
                <ProductCard
                
                key={product.id}
                name={product.name}
                imageUrl={product.imageUrl}
                category={product.category}
                price={product.price}
                />
            )
            )}
            

        </div>
    )


}

export default ProductList;