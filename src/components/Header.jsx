import { Link, useNavigate } from "react-router";

function Header() {
  const navigate = useNavigate();

  return (
    <header>
      <h1>OpenBoard</h1>
      <div className="header_actions">
        {/* Leva direto para a tela de login na rota "/" */}
        <Link to="/">Entrar</Link>
        <button className="btn btn--full" onClick={() => navigate("/publicar")}>
          Publicar Vaga - $299
        </button>
      </div>
    </header>
  );
}

export default Header;