
import { Button } from "./Component/Button"
import { Footer } from "./Component/Footer"
import { Header } from "./Component/Header"
import { Lists } from "./Component/Lists";
import { ProductCard } from "./Component/ProductCard";

export default function App(){

  const age = 2;

  return(
    <div>
      <h1>{age >= 18 ? "Adult" : "Minor"}</h1>

     <Header/>
     <Lists/>
     <Button/>
     <ProductCard/>
     <Footer/>
    </div>
  )
}