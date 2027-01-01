
function ProductCard({id,imageUrl,name,category, price}){

    return (
        <div className="product-card">
            <p>{id}</p>
            <img src={imageUrl} alt={name} />
            <h2>{name}</h2>
            <h3>{price}</h3>
            <p>{category}</p>

        </div>
    )
}

export default ProductCard;