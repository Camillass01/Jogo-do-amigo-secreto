# 🎁 Projeto: Sorteador de Amigos

Este é um projeto simples desenvolvido em **JavaScript, HTML e CSS**, com o objetivo de **fortalecer a lógica de programação**. A aplicação permite que o usuário adicione nomes de amigos em uma lista e realize o sorteio aleatório de um deles.

---

## 🚀 Funcionalidades

- ✅ Adicionar amigos a uma lista.
- ✅ Listar os amigos adicionados em tempo real.
- ✅ Sortear aleatoriamente um amigo da lista.
- ✅ Validar entradas para evitar nomes vazios.
- ✅ Interface simples e interativa.

---

## 🧠 Lógica do Projeto

A lógica principal do projeto está no controle de um array chamado `amigos`. Através de funções JavaScript, o usuário pode:

1. **Adicionar um amigo**:
   - Valida se o campo não está vazio.
   - Adiciona o nome ao array `amigos`.
   - Atualiza a lista na tela com os nomes já adicionados.

2. **Atualizar a lista de amigos**:
   - Percorre o array e exibe os nomes em uma lista (`<ul>`).

3. **Sortear um amigo**:
   - Verifica se há pelo menos um nome adicionado.
   - Utiliza `Math.random()` para sortear um nome da lista.
   - Exibe o nome sorteado na tela.

---

## 🖥️ Tecnologias Utilizadas

- **HTML5**
- **CSS3**
- **JavaScript (Vanilla)**
