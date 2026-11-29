
import { useNavigate } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Login() {
  const navigate = useNavigate();

  const handleEntrar = () => {
    navigate("/home");
  };

  return (
    <div className="page-wrapper">
      <Header />

      <main
        className="login-container"
        style={{
          maxWidth: "400px",
          margin: "4rem auto",
          padding: "2rem",
          border: "1px solid #ddd",
          borderRadius: "8px"
        }}
      >
        <h2>Acesse sua conta</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleEntrar();
          }}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "1.5rem"
          }}
        >
          <div
            className="form-group"
            style={{
              display: "flex",
              flexDirection: "column",
              textAlign: "left"
            }}
          >
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              placeholder="seu@email.com"
              style={{ padding: "0.5rem", marginTop: "0.25rem" }}
            />
          </div>

          <div
            className="form-group"
            style={{
              display: "flex",
              flexDirection: "column",
              textAlign: "left"
            }}
          >
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              placeholder="Sua senha"
              style={{ padding: "0.5rem", marginTop: "0.25rem" }}
            />
          </div>

          <button
            type="submit"
            className="btn btn--full"
            style={{
              padding: "0.75rem",
              marginTop: "1rem",
              cursor: "pointer"
            }}
          >
            Entrar
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default Login;
