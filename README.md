# 🥋 React Chuck Norris & Browser Info

Este projeto é uma Single Page Application (SPA) desenvolvida em **React** com **Vite**. A aplicação demonstra o consumo de APIs REST, gerenciamento de rotas dinâmicas e organização de ativos estáticos para criar uma interface funcional e responsiva.

---

## 🚀 Tecnologias Utilizadas

O projeto utiliza o que há de mais moderno no ecossistema JavaScript:

* **React 18**: Biblioteca principal para construção da interface baseada em componentes.
* **Vite**: Ferramenta de build de última geração que oferece um ambiente de desenvolvimento ultra-rápido.
* **React Router Dom**: Biblioteca para gerenciamento de navegação e rotas internas.
* **Fetch API**: Utilizada para requisições assíncronas às APIs externas.
* **CSS3**: Estilização modular com foco em experiência do usuário (UX).

---

## 📋 Funcionalidades e Endpoints

A aplicação está dividida em três módulos principais:

1.  **Navegador (Home):** Consome a API `apicagent` para detectar e exibir dados técnicos do navegador do usuário.
2.  **Chuck Norris:** Integração com a `chucknorris.io` para exibição de fatos aleatórios, utilizando hooks como `useEffect` e `useState`.
3.  **Sobre:** Página de identificação do desenvolvedor com carregamento de imagem local via diretório `public`.

---

## 💻 Instruções para Executar o Projeto Localmente

Siga os passos abaixo para configurar o ambiente de desenvolvimento:

### 1. Clonar ou Baixar o Projeto
Certifique-se de que todos os arquivos (`src`, `public`, `package.json`, etc.) estejam na pasta do projeto.

### 2. Instalar Dependências
Abra o terminal na pasta raiz e execute o comando para baixar os pacotes necessários:
```bash
npm install
## 📸 Capturas de Tela (Prints)

### Página de Dados do Navegador
![Tela do Navegador](/screenshots/imagemPROVA1.png)

### Página de Integração com API Chuck Norris
![Tela do Chuck Norris](/screenshots/imagemPROVA2.png)

### Página Sobre o Desenvolvedor
![Tela Sobre](/screenshots/imagemPROVA3.png)