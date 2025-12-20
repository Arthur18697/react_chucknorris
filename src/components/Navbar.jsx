import { Link } from 'react-router-dom'


export default function Navbar() {
return (
<header className="navbar">
<img
src="https://cataas.com/cat"
alt="Avatar gato"
className="avatar"
/>
<nav>
<Link to="/">Navegador</Link>
<Link to="/chuck">Chuck Norris</Link>
<Link to="/sobre">Sobre</Link>
</nav>
</header>
)
}