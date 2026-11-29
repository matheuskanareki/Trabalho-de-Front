import { useState } from "react";

function News() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (!email) {
            setError("Por favor, insira um email válido.");
            // CORREÇÃO: Corrigido setSucess para setSuccess
            setSuccess("");
            return;
        } else {
            setError("");
            // CORREÇÃO: Uso correto do setSuccess
            setSuccess("Obrigado por se inscrever!");
            setEmail("");
        }
    }

    return (
      /* Vinculado o handleSubmit ao onSubmit do formulário */
      <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', textAlign: 'center' }}>
        <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            style={{ padding: '0.5rem', marginRight: '0.5rem', width: '250px' }}
        />
        
        <button type="submit" className="btn" style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
            Inscrever-se
        </button>

        {/* Exibição condicional de mensagens de erro e sucesso */}
        {error && <p style={{ color: 'red', marginTop: '0.5rem' }}>{error}</p>}
        {success && <p style={{ color: 'green', marginTop: '0.5rem' }}>{success}</p>}

      </form>
    );
}

export default News;