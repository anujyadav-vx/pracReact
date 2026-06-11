export function Header(){
    const isLoggedIn = false
    return(
        <div>
            {isLoggedIn ? <h1>Welcome</h1> : <h1>Please login</h1>}
            <h1>Introduction</h1>
            <p>Hii, I am Anuj Yadav, Computer Science Graduate From University of Mumbai</p>
        </div>
    )
}