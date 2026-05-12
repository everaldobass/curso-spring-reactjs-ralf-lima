### Curso de Spring e React

# Ralf Lima: https://youtu.be/-0vDOIODAMY

- 01 Introdução

## 02 Configurar o anbiente

### Ddepencias

- Spring Boot DevTools
- Lombok
- Spring Web Web
- Spring Data JPA
- Gerando Tabela
  
### Configurar o properties

```
# Configuração do Servidor
server.port=8080

# Configuração do SQLite
spring.datasource.url=jdbc:sqlite:./dados/database.db
spring.datasource.driver-class-name=org.sqlite.JDBC

# Configuração do JPA/Hibernate
spring.jpa.database-platform=org.hibernate.community.dialect.SQLiteDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Desabilitar a feature do Hibernate que tenta buscar informações de banco de dados
spring.jpa.properties.hibernate.jdbc.lob.non_contextual_creation=true
```

## Pom xml

```
      <!-- SQLite JDBC Driver -->
        <dependency>
            <groupId>org.xerial</groupId>
            <artifactId>sqlite-jdbc</artifactId>
            <version>3.44.1.0</version>
        </dependency>
        
        <!-- Hibernate SQLite Dialect -->
        <dependency>
            <groupId>org.hibernate.orm</groupId>
            <artifactId>hibernate-community-dialects</artifactId>
        </dependency>

```

## 03 - Criar API

- https://start.spring.io/
- br.com.api.backend
- https://mvnrepository.com/repos/central
  
- 04 - Camada de Controle
- 05 - Base de Dados
- 06 - Camada de entidade
- 07 - Conexao com o Mysql / Sqlite3
- 08 - Camada Repositorio
- 09 - Rota de Cadastro
- 10 - Rota de Alteração
- 11 - Rota de Remoção
- 12 - CORS
- 13 - Node

### Spring Boot e React 
- 17 - Criando projeto React
  