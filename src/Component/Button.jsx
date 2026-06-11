

export function Button(){
    function handleClick(){
        alert("button clicked")
    }
    return(
        <div>
            <button onClick={() => handleClick("anuj")}>Click Me</button>
        </div>
    )
}