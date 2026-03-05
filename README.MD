# Calculadora Web

Uma calculadora simples e responsiva desenvolvida com HTML, CSS e JavaScript puro. Inclui funcionalidades como histórico de cálculos, modo escuro/claro e suporte ao teclado.

## Funcionalidades

- **Operações básicas**: Soma, subtração, multiplicação e divisão.
- **Validações**: Evita operadores consecutivos, pontos decimais duplicados e expressões inválidas.
- **Histórico**: Armazena os cálculos realizados na sessão atual.
- **Modo escuro/claro**: Toggle para alternar entre temas.
- **Suporte ao teclado**: Use números, operadores (+, -, *, /), Enter (calcular), Backspace (apagar) e Escape (limpar).
- **Responsiva**: Adapta-se a diferentes tamanhos de tela.
- **Testes automatizados**: Cobertura básica com Jest.

## Tecnologias Utilizadas

- **HTML5**: Estrutura da interface.
- **CSS3**: Estilização responsiva com variáveis CSS para temas.
- **JavaScript (ES6+)**: Lógica da calculadora e manipulação do DOM.
- **Jest**: Framework de testes com jsdom para simulação do DOM.

## Como Executar

### Pré-requisitos
- Node.js instalado (para testes).
- Navegador web.

### Instalação
1. Clone ou baixe o repositório.
2. Navegue até o diretório do projeto.
3. Instale as dependências:
   ```
   npm install
   ```

### Execução
- Abra o arquivo `index.html` diretamente no navegador.
- A calculadora estará pronta para uso.

### Testes
Execute os testes com:
```
npx jest
```

## Estrutura do Projeto

- `index.html`: Estrutura HTML da calculadora.
- `style.css`: Estilos CSS responsivos.
- `script.js`: Lógica JavaScript.
- `calculadora.test.js`: Testes unitários.
- `jest.config.js`: Configuração do Jest.
- `package.json`: Dependências e scripts.

## Exemplo de Uso

1. Digite uma expressão (ex.: 2+3).
2. Pressione "=" ou Enter para calcular.
3. Veja o resultado no display.
4. Use "H" para visualizar o histórico.
5. Use "T" para alternar o tema.

## Contribuição

Sinta-se à vontade para contribuir com melhorias, correções ou novas funcionalidades. Abra uma issue ou pull request.

## Licença

Este projeto é de uso educacional e não possui licença específica.