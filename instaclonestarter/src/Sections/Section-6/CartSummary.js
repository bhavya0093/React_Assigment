function CartSummary({item}){
   return (
        <div>
            <h1>Follower List</h1>

            {item.length == 0 ? ( <p>No Item yet ! </p> ):
            (<ul>
                {item.map((item,index) => (
                <li key={index}>{item.name} - {item.price}</li>
                ) )}
            </ul>
                )}

            {item.length >=3  && (
                 <button type="Submit">Checkout Now</button>
            )}
           
        </div>
        

    );
}

export default CartSummary;