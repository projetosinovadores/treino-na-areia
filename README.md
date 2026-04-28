# 🏐 Treino na Areia - App de Gestão para Professores

Treino na Areia é uma plataforma SaaS (Software as a Service) voltada para professores de futevôlei e esportes de areia gerenciarem suas turmas, alunos, treinos e pagamentos.

![Treino na Areia](https://via.placeholder.com/800x400?text=Treino+na+Areia) <!-- Substitua esta URL por um print real da sua tela principal -->

## 🚀 Funcionalidades

- **Autenticação Segura:** Login e cadastro de professores usando Supabase Auth.
- **Gestão de Alunos:** Adicione alunos, controle mensalidades, histórico de treinos e presenças.
- **Controle de Presença:** Interface rápida para marcar as presenças do dia a dia nas quadras.
- **Planos e Financeiro:** Controle dos diferentes planos oferecidos e pagamentos dos alunos.
- **Interface Mobile First:** O design foi feito pensando no professor na quadra usando o celular, com layout totalmente responsivo e experiência limpa.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React, Vite, React Router
- **Estilização:** CSS / Lucide React (Ícones)
- **Backend/Database:** Supabase (PostgreSQL, Auth e Row Level Security)
- **Hospedagem (Recomendada):** Vercel, Netlify ou Supabase Hosting

## 📦 Como rodar localmente

1. Clone o repositório
```bash
git clone https://github.com/SEU_USUARIO/treino-na-areia.git
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente
Crie um arquivo `.env.local` na raiz do projeto com as suas chaves do Supabase:
```env
VITE_SUPABASE_URL=sua_url_aqui
VITE_SUPABASE_ANON_KEY=sua_key_aqui
```

4. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

## 🔒 Segurança

Este projeto usa as Políticas de Segurança a Nível de Linha (RLS) do Supabase. Isso garante que os dados de um professor jamais se misturem ou possam ser acessados por outro professor.

---
Desenvolvido por [Seu Nome](https://linkedin.com/in/seuperfil)
