function OrderStatus({ order }){
    return (
        <div>
            <h1>Order Status</h1>
            <h2>{order ?"Delivered" : "On the way" }</h2>
        </div>
    );
}

export default OrderStatus