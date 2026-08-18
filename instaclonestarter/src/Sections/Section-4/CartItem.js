import { useState } from "react";

function CartItem({itemname}){
    const [count , setCount] = useState(1);

    return (

        <div>
            <h1>{itemname}</h1>
            <button onClick={() => {
                if(count > 1){
                    setCount(count - 1)
                }}}> - </button>
            <span> {count} </span>
            <button onClick={() => setCount(count + 1)}> + </button>
            
        </div>
    );
}

export default CartItem;