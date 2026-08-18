import PropTypes from "prop-types";

function ProductCard({productname , price}){
    return (
        <div>
            <h1>Name : {productname}</h1>
            <p>Price : ₹{price}</p>
        </div>
       
    );
}

ProductCard.propTypes = {
    productname : PropTypes.string.isRequired,
    price : PropTypes.number.isRequired,
};

export default ProductCard;