package br.com.api.backend.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

// Lonbok é uma biblioteca que gera automaticamente os métodos getters e setters, entre outros, para as classes Java.
@Getter
@Setter
@Entity

// A anotação @Getter e @Setter do Lombok gera automaticamente os métodos getters e setters para os campos da classe, eliminando a necessidade de escrevê-los manualmente.
public class Pessoa {
    // A classe Pessoa é uma entidade que representa uma pessoa, com campos para id, nome e cidade. Os métodos getters e setters são gerados automaticamente pelo Lombok.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    
    private Integer id;
    private String nome;    
    private String cidade;

}
