import React from "react";
import { useNavigate } from "react-router";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Depoimentos from "../components/Depoimentos";
import Vagas from "../components/Vagas";
import News from "../components/News";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  const handlePublicarVaga = () => {
    navigate("/publicar");
  };

  return (
    <div className="page-wrapper">
      <Header />

      <Hero
        title="As melhores vagas em startup de tecnologia"
        subtitle="Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras de recrutadores e candidatos que já fecharam vaga por aqui."
      >
        <button className="btn cta" onClick={handlePublicarVaga}>
          Publicar Vaga - $299
        </button>
      </Hero>

      <div className="conteudo">
        <Vagas />
      </div>

      <Hero
        title="Vagas novas, toda quinta-feira"
        subtitle="Resumo curto das melhores vagas direto no seu inbox"
      >
        <News />
      </Hero>

      <Hero
        title="Quem já usa o OpenBoard"
        subtitle="Depoimentos de recrutadores e candidatos que já fecharam vaga por aqui."
      >
        <Depoimentos />
      </Hero>

      <Footer />
    </div>
  );
}

export default Home;