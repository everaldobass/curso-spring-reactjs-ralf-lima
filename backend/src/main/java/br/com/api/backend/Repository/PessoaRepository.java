package br.com.api.backend.Repository;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import br.com.api.backend.Entity.Pessoa;


@Repository
public interface PessoaRepository extends CrudRepository<Pessoa, Integer> {
    
    
} 