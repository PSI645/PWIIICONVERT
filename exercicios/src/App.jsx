import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cabecalho from './components/Cabecalho';
//import Rodape    from './components/Rodape';
import Home    from './pages/Home';
import Maior   from './pages/Maior';
import Converte from './pages/Converte';

function App() {
  return (
    <BrowserRouter>
      <Cabecalho />
      <Routes>
          <Route path='/'        element={<Home />}    />
          <Route path='/maior'   element={<Maior />}   />
          <Route path='/conversao' element={<Converte />} />

          <Route path='*' element={
          <div style={{textAlign:'center', padding:'80px'}}>
            <h2>404 — Página não encontrada</h2>
            <p>A página que você buscou não existe.</p>
          </div>
        } />

      </Routes>

    </BrowserRouter>
  )
}

export default App
