# 🌍 CONNECT – Plataforma de Conexão Social

Plataforma front-end desenvolvida em **React.js** com foco em conectar projetos sociais, voluntários e apoiadores por meio de uma experiência moderna, responsiva e acessível.

---

## 🎯 Objetivo do Projeto

Desenvolver uma aplicação SPA (Single Page Application) capaz de:

- Dar visibilidade a projetos sociais  
- Incentivar doações e voluntariado  
- Facilitar a navegação entre diferentes áreas da plataforma  
- Transmitir confiança, empatia e profissionalismo através do design  

Este projeto foi desenvolvido como desafio final de Front-End, aplicando boas práticas de organização, componentização e responsividade.

---

## 🛠️ Tecnologias Utilizadas

- React.js  
- React Router DOM  
- SCSS (CSS Modules)  
- SweetAlert2  
- Vite  

---

## 🧠 Arquitetura do Projeto

Estrutura organizada de forma modular e escalável:

src/
 ├── assets/
 │   ├── icones/
 │   └── imagens/
 │
 ├── components/
 │   ├── header/
 │   ├── footer/
 │   └── infoCard/
 │
 ├── pages/
 │   ├── paginainicial/
 │   ├── doacao/
 │   ├── voluntariado/
 │   ├── mentoria/
 │   ├── eventosEP/
 │   └── usuario/
 │
 ├── App.jsx
 ├── main.jsx
 ├── globalStyles.scss


---

## 🔄 Rotas da Aplicação

| Rota | Página |
|------|--------|
| `/` | Página Inicial |
| `/doacao` | Doação |
| `/voluntariado` | Voluntariado |
| `/mentoria` | Mentoria |
| `/eventosEP` | Eventos & Palestras |
| `/usuario` | Perfil do Usuário |

Roteamento implementado com **React Router DOM**, centralizado no `App.jsx`.

---

## 🧩 Componentização

### Header
Contém navegação principal e menu do usuário com dropdown responsivo.

### Footer
Contém informações institucionais e links para redes sociais.

### InfoCard
Componente reutilizável utilizado nas páginas:
- Doação
- Mentoria
- Voluntariado
- Eventos & Palestras

O botão do InfoCard exibe um toast utilizando SweetAlert2:

- Se `tipo="doacao"` → "Doação realizada com sucesso"
- Se `tipo="inscricao"` → "Inscrição realizada com sucesso"
- Caso contrário → "Ação realizada com sucesso"

## 🎨 Estilização

- SCSS modular (`*.module.scss`)
- Arquivo global: `globalStyles.scss`
- Layout construído com Flexbox
- Uso de media queries para responsividade
- Organização de estilos por página e por componente

---

## 📱 Responsividade

A aplicação foi desenvolvida para funcionar em:

- Desktop
- Tablet (768px)
- Mobile (550px e 480px)
- Smartwatch (320px)

Foram utilizados:
- Flexbox
- max-width
- vh
- Media queries

---

## 📌 Funcionalidades Implementadas
- Navegação entre páginas sem recarregamento
- Componentização reutilizável
- Feedback visual com Toast
- Layout responsivo
- Estrutura organizada em pastas
- SCSS modular

---

## 👩‍💻 Desenvolvido por

- Beatriz Teodoro


