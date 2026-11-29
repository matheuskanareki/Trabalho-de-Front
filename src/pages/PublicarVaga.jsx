import { useState } from "react";
import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function PublicarVaga() {
  // Estados para cada campo do formulário (sem "id" e sem "publicada", como pede o critério)
  const [empresa, setEmpresa] = useState("");
  const [cargo, setCargo] = useState("");
  const [salario, setSalario] = useState("");
  const [modelo, setModelo] = useState("");
  const [area, setArea] = useState("");
  const [tipo, setTipo] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [tempo, setTempo] = useState("");

  // Estados para mostrar mensagem de erro ou de sucesso na tela
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // Função vazia de propósito: marca onde iria o envio para um servidor/API
  function salvar() {
  }

  function handleSubmit(e) {
    // Evita que a página recarregue ao clicar em salvar
    e.preventDefault();

    // Verifica se algum campo está vazio; se estiver, mostra erro e para aqui
    if (
      !empresa.trim() ||
      !cargo.trim() ||
      !salario.trim() ||
      !modelo.trim() ||
      !area.trim() ||
      !tipo.trim() ||
      !localizacao.trim() ||
      !tempo.trim()
    ) {
      setSucesso("");
      setErro("Preencha todos os campos em branco antes de salvar.");
      return;
    }

    // Se tudo estiver preenchido, chama salvar() e exibe mensagem de sucesso
    salvar();
    setErro("");
    setSucesso("Vaga publicada com sucesso!");
  }

  return (
    <>
      {/* Mantém o mesmo cabeçalho do site */}
      <Header />

      <main style={{ maxWidth: "560px", margin: "40px auto", padding: "0 20px" }}>
        <h2>Publicar Vaga</h2>

        {/* Formulário com os campos da vaga */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginTop: "16px",
          }}
        >
          <input
            className="form__input"
            type="text"
            placeholder="Empresa"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
          />

          <input
            className="form__input"
            type="text"
            placeholder="Cargo"
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
          />

          <input
            className="form__input"
            type="text"
            placeholder="Salário"
            value={salario}
            onChange={(e) => setSalario(e.target.value)}
          />

          <input
            className="form__input"
            type="text"
            placeholder="Modelo (Remoto, Híbrido, Presencial)"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
          />

          <input
            className="form__input"
            type="text"
            placeholder="Área (Engenharia, Design, Gestão)"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />

          <input
            className="form__input"
            type="text"
            placeholder="Tipo (Efetivo, Estágio, Meio período)"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          />

          <input
            className="form__input"
            type="text"
            placeholder="Localização (São Paulo, Santa Catarina, Rio Grande do Sul)"
            value={localizacao}
            onChange={(e) => setLocalizacao(e.target.value)}
          />

          <input
            className="form__input"
            type="text"
            placeholder="Tempo / Prazo (ex: 2h, agora)"
            value={tempo}
            onChange={(e) => setTempo(e.target.value)}
          />

          {/* Botão que dispara a validação e o envio do formulário */}
          <button className="btn" type="submit">
            Salvar
          </button>
        </form>

        {/* Mensagens de retorno para o usuário */}
        {erro && <p style={{ color: "red", marginTop: "12px" }}>{erro}</p>}
        {sucesso && <p style={{ color: "green", marginTop: "12px" }}>{sucesso}</p>}

        {/* Link simples para voltar para a listagem de vagas */}
        <p style={{ marginTop: "20px" }}>
          <Link to="/home">Voltar para vagas</Link>
        </p>
      </main>

      {/* Mantém o mesmo rodapé do site */}
      <Footer />
    </>
  );
}

export default PublicarVaga;