import { useParams, Link, useNavigate } from "react-router"; 
import Header from "../components/Header";
import Footer from "../components/Footer";
import { obterVagas } from "../data/vaga";

function VagaDetalhe() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Obtém a lista completa de vagas
    const vagas = obterVagas();

    // Busca a vaga correspondente ao ID informado na URL
    const vagaSelecionada = vagas.find(item => item.id === Number(id));

    // MELHORIA: Navegar para a Vaga Anterior
    const handleVagaAnterior = () => {
        const idAtual = Number(id);
        // Procura vagas com ID menor que o atual
        const vagasAnteriores = vagas.filter(item => item.id < idAtual);

        if (vagasAnteriores.length > 0) {
            // Pega a vaga anterior mais próxima (o maior ID dentre os menores)
            const proximaAnterior = vagasAnteriores[vagasAnteriores.length - 1];
            navigate(`/vaga/${proximaAnterior.id}`);
        } else {
            // Se estiver na primeira vaga, navega para a última da lista (Navegação Cíclica)
            const ultimaVaga = vagas[vagas.length - 1];
            navigate(`/vaga/${ultimaVaga.id}`);
        }
    };

    // MELHORIA: Navegar para a Próxima Vaga
    const handleProximaVaga = () => {
        const idAtual = Number(id);
        // Procura a próxima vaga na lista que tenha um ID maior que o atual
        const proximaVaga = vagas.find(item => item.id > idAtual);
        
        if (proximaVaga) {
            navigate(`/vaga/${proximaVaga.id}`);
        } else {
            // Se estiver na última vaga, volta para a primeira da lista
            const primeiraVaga = vagas[0];
            navigate(`/vaga/${primeiraVaga.id}`);
        }
    };

    // Função responsável por exibir a mensagem de confirmação ao clicar no botão 'Candidatar-se'
    const handleCandidatar = () => {
        alert(`Candidatura enviada com sucesso para a vaga de ${vagaSelecionada.cargo} na empresa ${vagaSelecionada.empresa}!`);
    };

    // Tratamento caso a vaga com o ID informado não seja encontrada
    if (!vagaSelecionada) {
        return (
            <div className="page-wrapper">
                <Header />
                <main className="container" style={{ width: '100%', padding: '2rem', textAlign: 'center' }}>
                    <h1>Vaga com o ID {id} não encontrada</h1>
                    <Link to="/home">Voltar para a lista de vagas</Link>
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
            <Header />

            <main
                className="vaga-detalhe-container"
                style={{
                    width: '100%',
                    maxWidth: '800px',
                    margin: '0 auto',
                    padding: '2rem'
                }}
            >
                {/* Barra de Navegação Superior com Botões Anterior / Próximo */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <Link to="/home" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
                        ← Voltar para a lista
                    </Link>
                    
                    {/* Grupo de botões para alternar vagas */}
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                            onClick={handleVagaAnterior} 
                            style={{ padding: '0.4rem 0.8rem', cursor: 'pointer', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#f8f9fa' }}
                        >
                            ← Vaga anterior
                        </button>

                        <button 
                            onClick={handleProximaVaga} 
                            style={{ padding: '0.4rem 0.8rem', cursor: 'pointer', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#f8f9fa' }}
                        >
                            Próxima vaga →
                        </button>
                    </div>
                </div>
                
                <div className="vaga-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' }}>
                    <div className="card__avatar" style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {inicialEmpresa}
                    </div>
                    <div>
                        <h2>{vagaSelecionada.cargo}</h2>
                        <p style={{ margin: 0, color: '#555' }}>{vagaSelecionada.empresa}</p>
                    </div>
                </div>

                <hr style={{ margin: '1.5rem 0' }} />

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

            <Footer />
        </div>
    );
}

export default VagaDetalhe;