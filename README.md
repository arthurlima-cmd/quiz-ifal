# Quiz IFAL — Desenvolvimento de Sistemas

Quiz ao vivo, estilo Kahoot, para o Curso Técnico em Desenvolvimento de Sistemas do IFAL Campus Marechal Deodoro (até 100 estudantes por partida).

- Site publicado pelo GitHub Pages a partir da pasta `docs/`.
- Banco de dados e login: projeto Firebase próprio, separado do quiz da ETEADC. Os dados do projeto ficam em `docs/config.js` e as regras de segurança em `firestore.rules`.
- Tela do professor: endereço do site + `#professor`. Estudantes: endereço do site, PIN e apelido.

## Como usar (professor)

1. Abra o endereço do site com `#professor` no final e entre com a conta Google autorizada.
2. **Minhas salas:** cada sala (turma, disciplina ou tema) tem o próprio banco de perguntas.
3. **Dentro da sala:**
   - defina o tempo para responder de cada nível;
   - escolha a segurança no celular: pergunta como imagem (não dá para copiar) ou pergunta só no telão;
   - ative ou não o bloqueio de quem sair da tela;
   - marque as perguntas que entram no quiz;
   - crie, edite e exclua perguntas, ou importe um `.json` (veja `modelo-perguntas.json`).
4. Clique em **Criar partida**.
