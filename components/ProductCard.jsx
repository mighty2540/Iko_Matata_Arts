import "tailwindcss";
function ProductCard({id,imageUrl,name,category, price}){

    return (
        <div className="product-card p-5 rounded-xl  ">
            <p>{id}</p>
            <img  src={imageUrl} alt={name} />
            <h2 className="font-bold text-2xl">{name}</h2>
            <h3 className="text-green-600 text-[20px] font-semibold">Ksh {price}</h3>
            <p className="font-extralight">{category}</p>

        </div>
    )
}

export default ProductCard;