const listaDepoimentos = [
  {
    id: 1,
    texto: "Encontrei minha vaga atual scrollando num sábado. Aplicação em dois cliques.",
    autor: "Lucas Silva",
    cargo: "Front-end Developer - VirtuTechgit",
  },
  {
    id: 2,
    texto: "Publicamos nossa vaga de dev e em menos de três dias já tínhamos candidatos qualificados.",
    autor: "Mariana Costa",
    cargo: "Tech Recruiter - Tec Solutions",
  },
  {
    id: 3,
    texto: "Sem formulários gigantes ou cadastro obrigatório. Foi o processo mais direto que já participei.",
    autor: "Rafael Mendes",
    cargo: "Product Designer - Nubank Lab",
  },
];

function Depoimentos() {
  return (
    <div className="depoimentos">
      {listaDepoimentos.map((item) => (
        <div key={item.id} className="depoimento__card">
          <p className="depoimento__texto">"{item.texto}"</p>
          <div className="depoimento__autor">
            <strong>{item.autor}</strong>
            <span>{item.cargo}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Depoimentos;