import { useParams, Link } from "react-router"; // Mantido o react-router do seu projeto original
import vagaList from "../data/vaga";

// Importação do Header e Footer para compor o layout completo exigido no trabalho
import Header from "../components/Header";
import Footer from "../components/Footer";

import { obterVagas } from "../data/vaga";

function VagaDetalhe() {
    const { id } = useParams();
    
    // Busca a vaga correspondente ao ID informado na URL
    const vagaSelecionada = obterVagas().find(item => item.id === Number(id));

    // Função responsável por exibir a mensagem de confirmação ao clicar no botão 'Candidatar-se'
    const handleCandidatar = () => {
        alert(`Candidatura enviada com sucesso para a vaga de ${vagaSelecionada.cargo} na empresa ${vagaSelecionada.empresa}!`);
    };

    // Tratamento de caso a vaga com o ID informado não seja encontrada
    if (!vagaSelecionada) {
        return (
            <div className="page-wrapper">
                <Header />
                <main className="container" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h1>Vaga com o ID {id} não encontrada</h1>
                    <Link to="/">Voltar para a lista de vagas</Link>
                </main>
                <Footer />
            </div>
        );
    }

    // Cálculo dinâmico da primeira letra do nome da empresa para o avatar
    const inicialEmpresa = vagaSelecionada.empresa 
        ? vagaSelecionada.empresa.trim().charAt(0).toUpperCase() 
        : "?";

    return (
        <div className="page-wrapper">
            {/* Header incluído no layout da página conforme solicitado */}
            <Header />

            <main className="vaga-detalhe-container" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>← Voltar para vagas</Link>
                
                <div className="vaga-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
                    {/* Avatar dinâmico exibindo a inicial da empresa */}
                    <div className="card__avatar" style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {inicialEmpresa}
                    </div>
                    <div>
                        <h2>{vagaSelecionada.cargo}</h2>
                        <p style={{ margin: 0, color: '#555' }}>{vagaSelecionada.empresa}</p>
                    </div>
                </div>

                <hr style={{ margin: '1.5rem 0' }} />

                {/* Exibição organizada e dinâmica dos dados da vaga alinhados com o modelo de dados */}
                <div className="vaga-info">
                    <p><strong>Salário:</strong> {vagaSelecionada.salario || "A combinar"}</p>
                    <p><strong>Modelo de Trabalho:</strong> {vagaSelecionada.modelo}</p>
                    {vagaSelecionada.area && <p><strong>Área:</strong> {vagaSelecionada.area}</p>}
                    {vagaSelecionada.localizacao && <p><strong>Localização:</strong> {vagaSelecionada.localizacao}</p>}
                    <p><strong>Data de Publicação:</strong> {vagaSelecionada.publicada || vagaSelecionada.tempo}</p>
                </div>

                {vagaSelecionada.descricao && (
                    <div className="vaga-descricao" style={{ marginTop: '1.5rem' }}>
                        <h3>Descrição da Vaga</h3>
                        <p>{vagaSelecionada.descricao}</p>
                    </div>
                )}

                {/* Botão de candidatura com evento de clique que dispara a confirmação */}
                <div style={{ marginTop: '2rem' }}>
                    <button 
                        onClick={handleCandidatar}
                        style={{
                            padding: '0.8rem 1.5rem',
                            backgroundColor: '#28a745',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            fontWeight: 'bold'
                        }}
                    >
                        Candidatar-se
                    </button>
                </div>
            </main>

            {/* Footer incluído no layout da página conforme solicitado */}
            <Footer />
        </div>
    );
}

export default VagaDetalhe;