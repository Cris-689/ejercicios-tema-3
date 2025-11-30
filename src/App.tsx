import { Component } from 'react'
import Listado from './componentes/Listado'
import Card from './componentes/Card'
import Galeria from './componentes/Galeria'
import { News, Jefatura, Igualdad } from './Pages/News'
import NoPage from './Pages/NoPage'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import { Navbar } from './componentes/Navbar'
import { Home } from './Pages/Home'
export class App extends Component {
  render() {
    return (
        // Ejercicio de la pagina 28
        // Actividad: Vamos a ver lo que hace. Después
        // haremos que saque un avatar según el nombre y
        // un párrafo con texto
        
        // ❗❗❗❗❗❗❗❗❗❗❗❗❗❗❗❗❗❗❗❗❗
        // url ejemplo: http://localhost:5173/home/Juan
        // <BrowserRouter>
        //   <Routes>
        //     <Route path="/home/:nombre" element={<Home />} />
        //   </Routes>
        // </BrowserRouter>
        
        // Esto es el ejercicio de la pagina 30
        // Actividad: Pon esto en
        // práctica sobre la web del
        // instituto anterior: En inicio
        // mostrarás las card, en fotos la
        // galería, en contacto la 404 y
        // que haya Outlet para ver las
        // noticias según sea jefatura o igualdad

        // Tambien sale la actividad de la pagina 22 como ruta, 
        // Actividad: Realiza un listado en formato tabla del
        // fichero heroes.json según el publisher del héroe
        // que será parámetro de la función. Ponedle CSS a
        // la tabla y crea un componente que muestre <li> o
        // <td> dependiendo del publisher
        <>
          <BrowserRouter>
          <Navbar/>
            <Routes>
              <Route path="/inicio" element={<Card />} />
              <Route path="/fotos" element={<Galeria />} />
              <Route path="/contacto" element={<NoPage />} />
              <Route path="/news" element={<News />}>
                <Route path="/news/jefatura" element={<Jefatura />} />
                <Route path="/news/igualdad" element={<Igualdad />} />
              </Route>
              <Route path='/ListarMarvel' element={<Listado publisher="Marvel Comics" />}/>
              <Route path='/ListarDC' element={<Listado publisher="DC Comics" /> }/>
            </Routes>
          </BrowserRouter>
        </>
    )
  }
}

export default App