import { useState } from "react";
import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { adicionarVaga } from "../data/vaga";

function PublicarVaga() {
  // Estados apenas para os campos preenchidos pelo usuário (sem id e sem publicada)
  const [empresa, setEmpresa] = useState("");
  const [cargo, setCargo] = useState("");
  const [salario, setSalario] = useState("");
  const [modelo, setModelo] = useState("");
  const [area, setArea] = useState("");
  const [tipo, setTipo] = useState("");
  const [localizacao, setLocalizacao] = useState("");

  // Feedback visual para validação e confirmação
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // Função vazia marcando onde o envio para o servidor entraria
  function salvar() {}

  function handleSubmit(e) {
    e.preventDefault();

    // Valida se algum campo obrigatório ficou em branco
    if (
      !empresa.trim() ||
      !cargo.trim() ||
      !salario.trim() ||
      !modelo.trim() ||
      !area.trim() ||
      !tipo.trim() ||
      !localizacao.trim()
    ) {
      setSucesso("");
      setErro("Preencha todos os campos antes de salvar.");
      return;
    }

    salvar();

    // Gera id e tempo automaticamente e salva localmente para exibir na Home
    adicionarVaga({
      id: Date.now(),
      empresa: empresa.trim(),
      cargo: cargo.trim(),
      salario: salario.trim(),
      modelo: modelo.trim(),
      area: area.trim(),
      tipo: tipo.trim(),
      localizacao: localizacao.trim(),
      tempo: "agora",
    });

    setErro("");
    setSucesso("Vaga salva!");
  }

  return (
    <div className="page-wrapper">
      <Header />

      <main style={{ width: "100%", maxWidth: "560px", margin: "40px auto", padding: "0 20px" }}>
        <h2>Publicar Vaga</h2>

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

          <button className="btn" type="submit">
            Salvar
          </button>
        </form>

        {erro && <p style={{ color: "red", marginTop: "12px" }}>{erro}</p>}
        {sucesso && <p style={{ color: "green", marginTop: "12px" }}>{sucesso}</p>}

        <p style={{ marginTop: "20px" }}>
          <Link to="/home">Voltar para Home</Link>
        </p>
      </main>

      <Footer />
    </div>
  );
}

export default PublicarVaga;