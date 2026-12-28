# Dois Andares

Site de demonstração para hamburguerias, com cardápio, carrinho e pedido pelo WhatsApp.

**Ver o site:** <https://hamburgueria-dois-andares.marinn.workers.dev>

> **Hamburgueria fictícia.** O nome, os preços, o endereço e os contatos são inventados.

![Página inicial no computador](imagens/computador.png)

<img src="imagens/celular.png" alt="Página inicial no celular" width="300">

## Motivação

O projeto foi criado como portfólio, para mostrar a restaurantes e lanchonetes como receber pedidos organizados direto no WhatsApp, a partir de um site simples e rápido.

## Funcionalidades

- Cardápio por categorias, com preços e descrições
- Adicionais e observações em cada hambúrguer
- Desenho do hambúrguer que muda conforme os ingredientes escolhidos
- Carrinho com quantidades e total, mantido no navegador se a página for fechada
- Entrega, com taxa fixa, ou retirada no balcão
- Escolha da forma de pagamento e pedido de troco
- Aviso de aberto ou fechado conforme o horário de São Paulo
- Pedido enviado como mensagem pronta no WhatsApp
- Layout adaptado para computador e celular

O site não recebe pagamentos. O restaurante confirma o pedido e combina a cobrança pelo WhatsApp.

## Tecnologias

- **HTML5:** estrutura da página e das janelas de pedido
- **CSS3:** visual, layout responsivo e animação
- **JavaScript:** cardápio, carrinho, horários, mensagem do pedido e desenhos em SVG

Não usa frameworks nem exige instalação. As fontes Bowlby One e Instrument Sans vêm do Google Fonts.

## Como abrir

Baixe o repositório e abra o arquivo `index.html` no navegador.

```bash
git clone https://github.com/fco-romario/hamburgueria-dois-andares.git
```

## Como adaptar para outro restaurante

| O que mudar | Onde |
|---|---|
| Produtos, preços e adicionais | `cardapio.js` |
| WhatsApp, taxa de entrega e horários | `LOJA`, no início de `cardapio.js` |
| Nome, textos, endereço e telefone | `index.html` (o nome usado no pedido fica em `cardapio.js`) |
| Cores | variáveis no início de `style.css` |

Na demonstração, o número do WhatsApp está vazio, então o aplicativo pede para escolher um contato.

Em um site real, remova também a faixa de aviso do topo e a linha `noindex` de `index.html`, que pede aos buscadores para não listar a página.

## Estrutura

```text
├── index.html    Página e janelas de pedido
├── style.css     Cores, fontes e layout
├── cardapio.js   Produtos, preços, horários e contato
├── desenho.js    Ilustrações dos hambúrgueres
├── script.js     Carrinho, horários e mensagem do pedido
├── imagens/      Capturas usadas neste README
└── README.md
```

## Publicação

O site está publicado na [Cloudflare Workers](https://workers.cloudflare.com/), conectada a este repositório. Cada push na branch `main` atualiza o site.

**Endereço:** <https://hamburgueria-dois-andares.marinn.workers.dev>

## Autor

Desenvolvido por [fco-romario](https://github.com/fco-romario).

## Direitos

Todos os direitos reservados. O código e o conteúdo não podem ser copiados, modificados ou distribuídos sem autorização do autor.
