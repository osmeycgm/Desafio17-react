import Formulario1 from "./Formulario/Formulario1"
import Formulario2 from "./Formulario/Formulario2"
import { Header } from "./Header/Header"


export const Home = () => {
  return (
 <>
            <main className="main">
                <Header/>
                
                <Formulario1/>
                {/*<Formulario2/>*/}
                
            </main>
        </>

  )
}
