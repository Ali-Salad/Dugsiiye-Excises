import { useContext } from "react";
import CartContext from "./CartContext";

function ProductItem({ itemId, itemName, price }) {
    const { addToCart } = useContext(CartContext);

    const handleAdd = () => {
        addToCart({ productId: itemId, name: itemName, price });
    };

    return (
        <div>
            <p>{itemName}</p>
            <p>Price: ${price}</p>
            <button onClick={handleAdd}>Add to cart</button>
        </div>
    );
}

export default ProductItem;