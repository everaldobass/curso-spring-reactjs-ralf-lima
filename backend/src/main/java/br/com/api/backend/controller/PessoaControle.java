package br.com.api.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import br.com.api.backend.Entity.Pessoa;
import br.com.api.backend.Repository.PessoaRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
//import org.springframework.web.bind.annotation.RequestMapping;


@CrossOrigin(value = "*") // Permite requisições do frontend rodando externomente, sem restrições de origem
//@CrossOrigin(origins = "http://localhost:8080") // Permite requisições do frontend rodando em localhost:3000
@RestController
//@RequestMapping("/pessoa")

public class PessoaControle {

    @Autowired
    private PessoaRepository repository;

    // O método OlaMundo é um endpoint GET que retorna a string "Olá mundo!" quando acessado. 
    // O método cadastrar é um endpoint POST que recebe um objeto Pessoa no corpo da requisição, salva esse objeto no banco de dados usando o repositório e retorna o objeto salvo.
    @GetMapping("/")
    public String OlaMundo() {
        return "Olá mundo!";
    }


    // O método cadastrar é um endpoint POST que recebe um objeto Pessoa no corpo da requisição 
    // salva esse objeto no banco de dados usando o repositório e retorna o objeto salvo.
    @PostMapping("/cadastrar")
    public Pessoa cadastrar(@RequestBody Pessoa pessoa) {
        return repository.save(pessoa);
    }
    

    // O método listar é um endpoint GET que retorna uma lista de todas as pessoas cadastradas no banco de dados. 
    // Ele utiliza o método findAll do repositório para obter essa lista.
    @GetMapping("/selecionar")
    public Iterable<Pessoa> selecionar() {
        return repository.findAll();
    }


    // O método para alterar é um endpoint PUT que recebe um objeto Pessoa no corpo da requisição. 
    // Atualiza os dados dessa pessoa no banco de dados usando o repositório e retorna o objeto atualizado. 
    // Ele utiliza o método save do repositório para realizar a atualização.
    @PutMapping("/alterar/{id}")
    public Pessoa alterar(@PathVariable Integer id, @RequestBody Pessoa pessoa) {
        pessoa.setId(id);
        return repository.save(pessoa);
    }


    // O método para excluir é um endpoint DELETE que recebe um ID de pessoa como parâmetro na URL. 
    // Exclui a pessoa correspondente do banco de dados usando o repositório e retorna uma string indicando que a pessoa foi excluída.
    // Ele utiliza o método deleteById do repositório para realizar a exclusão.
    @DeleteMapping("/remover/{id}")
    public String remover(@PathVariable Integer id) {
        repository.deleteById(id);
        return "Pessoa excluída com sucesso!";
    }

}
