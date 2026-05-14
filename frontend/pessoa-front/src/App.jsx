import Formulario from "./components/Formulario";
import Tabela from "./components/Tabela";

// Hook useEffect e useState
import { useEffect, useState } from "react";

// Componetes
function App() {
  //Hook useState
  const [pessoas, setPessoas] = useState([]);
  // Visibilidade Botão
  const [botaoCadastrar, setBotaoCadastrar] = useState(true);

  const [pessoa, setPessoa] = useState({ id:null, nome:"", cidade:"" });

  // Hook useEffect
  useEffect(() => {
    fetch("http://localhost:8080/selecionar")
      .then((resposta) => resposta.json())
      .then(dados => setPessoas(dados));
  }, []);


  // Atualizar objeto pessoa
  const atualizarPessoa = (e) => {
    const { name, value } = e.target;
    setPessoa({ ...pessoa, [name]: value });
  };


  //Cadastrar Pessoa
  const cadastrar = () => {
    fetch("http://localhost:8080/cadastrar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pessoa),
    })
      .then((retorno) => retorno.json())
      .then((p) => {
        setPessoas((vetor) => [...vetor, p]);
        setPessoa({ id: null, nome:"", cidade:"" });
      });
  };


  // selecionar
  const selecionarPessoa = (indice) => {
    setPessoa(pessoas[indice]);
    setBotaoCadastrar(false);
  };

  // Cancelar
  const cancelar = () => {
  setPessoa({ id: null, nome: "", cidade: "" });
  setBotaoCadastrar(true);
};



  // Alterar
  const alterar = () => {
    fetch("http://localhost:8080/alterar/" + pessoa.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pessoa),
    })
      .then((retorno) => retorno.json())
      .then((p) => {
        setPessoas(pessoas.map((obj) => (obj.id === p.id ? p : obj)));
        cancelar();
      });
  };


  // Remover
  const remover = () => {
    fetch("http://localhost:8080/remover/" + pessoa.id, {
      method: "DELETE",
    }).then(() => {
      setPessoas(pessoas.filter((obj) => obj.id !== pessoa.id));
      cancelar();
    });
  };



  return (
    <>
      <Formulario
        // Visibilidade botão
        botao={botaoCadastrar}

        //Atualizar Pessoa
        atualizarPessoa={atualizarPessoa}

        // cadastrar
        cadastrar={cadastrar}

        // Selecionar Pessoa
        pessoa={pessoa}

        // Cancelar
        cancelar={cancelar}

        // Alterar
        alterar={alterar}

        // Remover
        remover={remover}
      />
      <Tabela registros={pessoas} funcao={selecionarPessoa} />
    </>
  );
}

export default App;
