// Este é um componente de tabela simples. Ele pode ser expandido para incluir funcionalidades adicionais, como exibição de dados, ordenação, etc.
function Tabela({ registros, funcao }) {
  return (
    <div className="container mt-5">
      <h4>Tabela de Pessoas</h4>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Cidade</th>
            <th>Selecionar</th>
          </tr>
        </thead>
        
        <tbody>

          {registros.map((obj, indice) => (
            <tr key={indice}>
              <td>{indice + 1}</td>
              <td>{obj.nome}</td>
              <td>{obj.cidade}</td>
              <td>
                <button onClick={() => funcao(indice)} className="btn btn-primary">Selecionar</button>
              </td>
            </tr>
          ))}

        </tbody>
      </table>
    </div>
  );
}

export default Tabela;
