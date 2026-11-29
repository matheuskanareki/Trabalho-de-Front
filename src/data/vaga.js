const vagalist = [
  {
    id: 1,
    empresa: "VirtuTechgit",
    cargo: "Front-end Developer",
    salario: "R$ 5.000,00 - R$ 7.000,00",
    modelo: "Remoto",
    area: "Engenharia",
    tipo: "Efetivo",
    localizacao: "São Paulo",
    tempo: "2h",
  },
  {
    id: 2,
    empresa: "Stark Industries",
    cargo: "Desenvolvedor Back-end",
    salario: "R$ 7.000,00 - R$ 10.000,00",
    modelo: "Híbrido",
    area: "Engenharia",
    tipo: "Efetivo",
    localizacao: "Santa Catarina",
    tempo: "20h",
  },
  {
    id: 3,
    empresa: "Tech Solutions",
    cargo: "Estagiário de Engenharia de Software",
    salario: "R$ 2.100,00 - R$ 3.000,00",
    modelo: "Híbrido",
    area: "Engenharia",
    tipo: "Estágio",
    localizacao: "Rio Grande do Sul",
    tempo: "24h",
  },
  {
    id: 4,
    empresa: "Creative Minds",
    cargo: "Designer Gráfico",
    salario: "R$ 3.500,00",
    modelo: "Remoto",
    area: "Design",
    tipo: "Meio período",
    localizacao: "São Paulo",
    tempo: "5h",
  },
  {
    id: 5,
    empresa: "Wave Ops",
    cargo: "Analista de Projetos",
    salario: "R$ 6.000,00",
    modelo: "Presencial",
    area: "Gestão",
    tipo: "Efetivo",
    localizacao: "Santa Catarina",
    tempo: "1d",
  },
];

// Lê as vagas iniciais + vagas criadas pelo usuário no navegador
export function obterVagas() {
  const salvas = JSON.parse(localStorage.getItem("vagas_extras")) || [];
  return [...vagalist, ...salvas];
}

// Adiciona uma nova vaga no navegador
export function adicionarVaga(novaVaga) {
  const salvas = JSON.parse(localStorage.getItem("vagas_extras")) || [];
  localStorage.setItem("vagas_extras", JSON.stringify([novaVaga, ...salvas]));
}

export default vagalist;