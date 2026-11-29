import { Link } from "react-router";

function VagaCard({ 
  id,
  empresa,
  cargo,
  salario,
  modelo,
  tempo,
  publicada // Adicionado prop 'publicada' para permitir alinhar a exibição com os dados da vaga fornecidos no trabalho
}) {
  // Calculado dinamicamente a primeira letra da empresa (solicitado: extrair a inicial do nome da empresa para o avatar em vez de manter uma letra fixa)
  const inicialEmpresa = empresa 
    ? empresa.trim().charAt(0).toUpperCase() // Remove espaços extras e converte a primeira letra para maiúscula
    : "?"; // Valor de fallback caso o nome da empresa não venha preenchido

  return (
    <div className="card">
      {/* Substituída a letra 'v' estática pela inicial dinâmica da empresa calculada acima */}
      <div className="card__avatar">
        {inicialEmpresa}
      </div>

      <div className="card__text">
        <p>{empresa}</p>
        <h3>{cargo}</h3>
        <span className="salaro">{salario}</span>
        <span>{modelo}</span>
        {/* Renderiza dinamicamente o campo de data/tempo recebido por props (prioriza 'publicada' se existir) */}
        <span>{publicada || tempo}</span>
      </div>

      <div className="card__actions">
        {/* Removido o <span>2h</span> hardcoded (solicitado: garantir que nenhum valor fique fixo no componente) */}
        <Link to={`/vaga/${id}`}>candidatar-se</Link>
      </div>
    </div>
  );
}       

export default VagaCard;