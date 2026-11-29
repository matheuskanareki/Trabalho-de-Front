import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Page404() {
  return (
    <div className="page-wrapper">
      <Header />

      <main style={{ padding: "40px 20px", textAlign: "center" }}>
        <h1>404 - Página não encontrada</h1>
        <p style={{ margin: "12px 0 20px" }}>
          A página que você está procurando não existe.
        </p>
        <Link to="/">Voltar à página inicial</Link>
      </main>

      <Footer />
    </div>
  );
}

export default Page404;