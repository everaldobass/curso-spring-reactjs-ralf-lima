
// importar os componentes Formulario e Tabela
import './Formulario.css';

function Formulario({botao, atualizarPessoa, cadastrar, pessoa, cancelar, alterar, remover}) {
    return (

        <form action="" class="container mt-5">
            <h1>Formulario de Cadastro</h1>

            <div class="mb-3">

            <label htmlFor="Codigo" class="form-label">Código</label>
            <input className="form-control"  type="number" defaultValue={pessoa.id}
            onChange={atualizarPessoa} name="id" placeholder=""  readOnly />

            <label htmlFor="Nome" class="form-label">Nome</label>
            <input className="form-control" type="text" defaultValue={pessoa.nome} 
            onChange={atualizarPessoa} name="nome" placeholder="Digite o nome" />
            
            <label htmlFor="Sobrenome" class="form-label">Cidade</label>
            <input className="form-control" type="text"  defaultValue={pessoa.cidade}
            onChange={atualizarPessoa} name='cidade' placeholder="Digite a Cidade"  />

            </div>

            {
                botao
                ?
                <input class="btn btn-primary" type="button" onClick={cadastrar} value="Cadastrar"></input>
                :
                <>
                 <input className="btn btn-primary" type="button" onClick={alterar} value="Alterar"></input>
                 <input className="btn btn-primary" type="button" onClick={remover} value="Remover"></input>
                 <input className="btn btn-primary" type="button" onClick={cancelar} value="Cancelar"></input>
                </>         
            }
        
        </form>
    );
}

export default Formulario;