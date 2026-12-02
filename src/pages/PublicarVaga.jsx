import { useState } from "react";
import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { adicionarVaga } from "../data/vaga";

function PublicarVaga() {
  const [empresa, setEmpresa] = useState("");
  const [cargo, setCargo] = useState("");
  const [salario, setSalario] = useState("");
  const [modelo, setModelo] = useState("");
  const [area, setArea] = useState("");
  const [tipo, setTipo] = useState("");
  const [localizacao, setLocalizacao] = useState("");

  // Estados de feedback visual para erro ou confirmação
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // Função vazia marcando onde entraria o envio ao servidor
  function salvar() {}

  function handleSubmit(e) {
    e.preventDefault();

    // Erro de validação: todos os campos devem ser preenchidos antes de salvar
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

    //gera id e tempo automaticamente e salva no localStorage para aparecer na Home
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

        {/* Formulário controlado com os campos da vaga */}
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

        {/* Mensagens de validação (erro) ou confirmação (sucesso) */}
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
