import { useState } from "react";
import { useNavigate } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Login() {
  const navigate = useNavigate();

  // Alterna entre a tela de entrar e a de criar conta nova
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !senha.trim() || (modoCadastro && !nome.trim())) {
      setMensagem("Preencha todos os campos.");
      return;
    }

    if (modoCadastro) {
      // Simula criação de conta simples e volta para login
      setMensagem("Conta criada! Agora faça login.");
      setModoCadastro(false);
      setSenha("");
      return;
    }

    navigate("/home");
  };

  return (
    <div className="page-wrapper">
      <Header />

      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
        }}
      >
        <div
          className="login-container"
          style={{
            width: "100%",
            maxWidth: "400px",
            padding: "2rem",
            border: "1px solid #ddd",
            borderRadius: "8px",
            backgroundColor: "#ffffff",
          }}
        >
          <h2>{modoCadastro ? "Criar nova conta" : "Acesse sua conta"}</h2>

          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              marginTop: "1.5rem",
            }}
          >
            {/* Campo extra que aparece só quando está criando conta nova */}
            {modoCadastro && (
              <div
                className="form-group"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "left",
                }}
              >
                <label htmlFor="nome">Nome</label>
                <input
                  type="text"
                  id="nome"
                  placeholder="Seu nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  style={{ padding: "0.5rem", marginTop: "0.25rem" }}
                />
              </div>
            )}

            <div
              className="form-group"
              style={{
                display: "flex",
                flexDirection: "column",
                textAlign: "left",
              }}
            >
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ padding: "0.5rem", marginTop: "0.25rem" }}
              />
            </div>

            <div
              className="form-group"
              style={{
                display: "flex",
                flexDirection: "column",
                textAlign: "left",
              }}
            >
              <label htmlFor="senha">Senha</label>
              <input
                type="password"
                id="senha"
                placeholder="Sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                style={{ padding: "0.5rem", marginTop: "0.25rem" }}
              />
            </div>

            <button
              type="submit"
              className="btn btn--full"
              style={{
                padding: "0.75rem",
                marginTop: "0.5rem",
                cursor: "pointer",
              }}
            >
              {modoCadastro ? "Criar conta" : "Entrar"}
            </button>
          </form>

          {mensagem && (
            <p style={{ marginTop: "1rem", fontSize: "14px", textAlign: "center" }}>
              {mensagem}
            </p>
          )}

          <p style={{ marginTop: "1.25rem", textAlign: "center", fontSize: "14px" }}>
            {modoCadastro ? "Já tem conta? " : "Ainda não tem conta? "}
            <button
              type="button"
              onClick={() => {
                setModoCadastro(!modoCadastro);
                setMensagem("");
              }}
              style={{
                background: "none",
                border: "none",
                color: "#007bff",
                textDecoration: "underline",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {modoCadastro ? "Fazer login" : "Criar conta nova"}
            </button>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Login;