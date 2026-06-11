export function Lists(){
    const fruites = ["apple", "orange", "mango"];
    return(
        <div>
            {fruites.map((fruit, index) =>(
                <h1 key={index}>{fruit}</h1>
            ))}
            
        </div>
    )
}