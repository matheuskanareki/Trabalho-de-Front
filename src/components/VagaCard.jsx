import { Link } from "react-router";

function VagaCard({ 
  id,
  empresa,
  cargo,
  salario,
  modelo,
  tempo,
  publicada 
}) {
  const inicialEmpresa = empresa 
    ? empresa.trim().charAt(0).toUpperCase() 
    : "?";

  return (
    <div className="card">
      <div className="card__avatar">
        {inicialEmpresa}
      </div>

      <div className="card__text">
        <p>{empresa}</p>
        <h3>{cargo}</h3>
        <span className="salario">{salario}</span>
        <span>{modelo}</span>
        {/* MUDANÇA: O elemento do tempo foi removido do bloco central */}
      </div>

      <div className="card__actions">
        <Link to={`/vaga/${id}`}>candidatar-se</Link>
        {/* MUDANÇA: O tempo foi inserido aqui, posicionado abaixo do botão */}
        <span className="card__tempo">{publicada || tempo}</span>
      </div>
    </div>
  );
}       

export default VagaCard;