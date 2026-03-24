import { Link, NavLink } from 'react-router-dom';
import './Cabecalho.css';

function Cabecalho() {
    return (    
    <nav>
        <NavLink
          to='/'
          className={({ isActive }) => isActive ? 'ativo' : ''}
          end
        >
          Home
        </NavLink>
        <NavLink
          to='/maior'
          className={({ isActive }) => isActive ? 'ativo' : ''}
        >
          Maior Número
        </NavLink>
        <NavLink
          to='/conversao'
          className={({ isActive }) => isActive ? 'ativo' : ''}
        >
          Conversão
        </NavLink>
    </nav>
    )
}
export default Cabecalho;