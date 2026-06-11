export function ProductCard(){
    function handleClick(){
        alert("Succesfully Buyed")
    }
    return<>
    <div>
        <h1>Product Card Name</h1>
        <img src="https://static.digit.in/HP-OmniBook-3-15-fn0007AU-AI-Laptop-1-1.jpg" alt="iphone 17 pro max" />
        <h2>Rs. 125000</h2>
        <button onClick={handleClick}>Buy Now</button>
    </div>
    </>
}