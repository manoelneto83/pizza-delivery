---
stepsCompleted: [1]
inputDocuments: []
session_topic: 'Sistema Web Pizza Delivery - Lista completa de funcionalidades'
session_goals: 'Gerar lista completa de funcionalidades para o sistema web (browser) antes de começar o desenvolvimento'
selected_approach: 'AI-Recommended Techniques'
techniques_used: []
ideas_generated: []
context_file: ''
---

# Brainstorming Session Results

**Facilitador:** tropa
**Data:** 2026-03-01

## Session Overview

**Tópico:** Sistema Web **Pizza Delivery** — sistema rodando no browser (não app mobile)
**Objetivos:** Gerar uma lista **completa** de funcionalidades para toda a plataforma antes de iniciar o desenvolvimento

### Contexto

Sistema web de entrega de pizza com duas grandes áreas:
- **Área do Cliente** — pedido online, cardápio, carrinho, bebidas, pagamento, rastreamento, histórico
- **Área Manager** — gerenciamento do cardápio, pedidos, histórico, relatórios

### Funcionalidades Inicialmente Mencionadas

| Área | Funcionalidade |
|------|---------------|
| Cliente | Cardápio com filtros |
| Cliente | Escolha de pizzas |
| Cliente | Escolha de bebidas (refrigerante, água, suco) |
| Cliente | Campo de observações no pedido |
| Cliente | Carrinho de compras |
| Cliente | Forma de pagamento (Dinheiro/Crédito/Débito/Pix) |
| Cliente | Rastreamento do pedido em tempo real |
| Cliente | Histórico de pedidos |
| Manager | Gerenciamento do cardápio |
| Manager | Gestão de pedidos |
| Manager | Histórico de pedidos |
| Manager | Relatórios (diário, mensal, por período) |

---

## Ideias e Funcionalidades Geradas

### 🍕 ÁREA DO CLIENTE — Cardápio

1. Listagem de pizzas com foto, nome, ingredientes e preço
2. Filtros por categoria (Tradicional, Especial, Premium, Doce)
3. Filtro por tamanho (Broto, Média, Grande, Família)
4. Filtro por ingrediente (ex: sem cebola, sem glúten)
5. Campo de busca por nome da pizza
6. Ordenação por preço (menor → maior / maior → menor)
7. Ordenação por popularidade (mais pedidos)
8. Badge "Mais Pedido" na pizza mais popular
9. Badge "Novidade" para pizzas novas
10. Badge "Promoção" com preço original riscado
11. Descrição detalhada de cada pizza (ingredientes completos)
12. Visualização de alérgenos por item
13. Indicador vegetariana/vegana
14. Indicador de nível de picância (pimentinha visual)
15. Modo de visualização: grade ou lista
16. Foto em destaque no topo do cardápio (banner/hero)
17. Seção "Pizzas em Destaque" no topo
18. Pizza "do dia" com destaque especial
19. Combos (pizza + bebida com desconto)
20. Meio a meio — escolher dois sabores na mesma pizza

### 🥤 ÁREA DO CLIENTE — Bebidas

21. Listagem de bebidas por categoria (Refrigerante, Água, Suco, Cerveja)
22. Foto e preço de cada bebida
23. Filtro por tipo de bebida
24. Tamanhos disponíveis (lata, garrafa 600ml, garrafa 2L)
25. Indicador de bebidas geladas/disponíveis
26. Combo de bebidas (leve 2 pague 1)

### 🛒 ÁREA DO CLIENTE — Carrinho

27. Adicionar/remover itens do carrinho
28. Alterar quantidade de cada item
29. Resumo do pedido com subtotal por item
30. Total do pedido destacado
31. Campo de cupom de desconto
32. Cálculo de taxa de entrega automático (por CEP/distância)
33. Estimativa de tempo de entrega no carrinho
34. Observações gerais do pedido
35. Observações por item (ex: "sem cebola nesta pizza")
36. Mini-carrinho flutuante com contador de itens
37. Aviso se o carrinho estiver vazio
38. Salvar carrinho para continuar depois (sessão persistida)
39. Botão "Continuar comprando"
40. Botão "Limpar carrinho"

### 📝 ÁREA DO CLIENTE — Pedido e Checkout

41. Formulário de endereço de entrega (CEP autocomplete)
42. Endereços salvos para reutilização rápida
43. Seleção de horário preferido de entrega (se disponível)
44. Escolha da forma de pagamento: Dinheiro / Crédito / Débito / Pix
45. Campo "Troco para quanto?" quando selecionado Dinheiro
46. QR Code do Pix exibido para o cliente copiar/escanear
47. Revisão final do pedido antes de confirmar
48. Botão de confirmação de pedido
49. Número do pedido gerado após confirmação
50. Tela de sucesso com resumo e número do pedido
51. E-mail/notificação de confirmação do pedido
52. Pedido mínimo configurável (ex: R$ 30,00)

### 📍 ÁREA DO CLIENTE — Rastreamento em Tempo Real

53. Tela de rastreamento com status do pedido
54. Status: Recebido → Em Preparo → Saiu para Entrega → Entregue
55. Barra de progresso visual dos status
56. Tempo estimado de entrega atualizado dinamicamente
57. Mapa com localização aproximada do entregador (futuro)
58. Notificação quando o status muda
59. Nome/foto do entregador ao sair para entrega
60. Botão para ligar para o entregador

### 📋 ÁREA DO CLIENTE — Histórico de Pedidos

61. Lista de pedidos anteriores com data e valor
62. Detalhes de cada pedido histórico
63. Status final de cada pedido (Entregue / Cancelado)
64. Botão "Pedir novamente" — replica pedido anterior no carrinho
65. Filtro de histórico por período
66. Avaliação do pedido (estrelas de 1 a 5)
67. Campo de comentário na avaliação
68. Nota fiscal/recibo digital por pedido

### 👤 ÁREA DO CLIENTE — Conta e Autenticação

69. Cadastro com nome, e-mail, telefone e senha
70. Login com e-mail e senha
71. Login social (Google)
72. Recuperação de senha por e-mail
73. Perfil do cliente (editar dados pessoais)
74. Gerenciar endereços salvos
75. Opção de conta "Convidado" (sem cadastro, apenas dados de contato)

### 🎁 ÁREA DO CLIENTE — Engajamento e Fidelidade

76. Programa de pontos por pedido
77. Cupons de desconto por e-mail/código
78. Banner de promoção no topo da página
79. Notificação de promoção do dia
80. Contagem regressiva de promoção com tempo limite
81. WhatsApp para suporte ao cliente (botão flutuante)
82. Pop-up de boas-vindas com oferta especial

---

### 🧑‍💼 ÁREA MANAGER — Autenticação e Acesso

83. Login separado para area de manager
84. Níveis de acesso: Super Admin / Atendente / Cozinha / Entregador
85. Histórico de login por usuário manager
86. Gerenciamento de usuários da área manager

### 📋 ÁREA MANAGER — Gestão do Cardápio

87. CRUD completo de pizzas (criar/editar/excluir)
88. Upload de foto da pizza
89. Ativar/desativar pizza do cardápio (sem excluir)
90. Definir disponibilidade por tamanho e preço
91. Gerenciar categorias do cardápio
92. CRUD de bebidas
93. Ativar/desativar bebidas
94. Gerenciar combos e promoções
95. Definir preço diferenciado por tamanho
96. Controle de estoque por item (disponível/indisponível hoje)
97. Ordem de exibição dos itens no cardápio (arrastar para reordenar)
98. Duplicar pizza/bebida existente para facilitar cadastro

### 📦 ÁREA MANAGER — Gestão de Pedidos

99. Painel de pedidos em tempo real (kanban ou lista)
100. Visualização por status: Novos / Em Preparo / Saiu / Entregue
101. Notificação sonora/visual ao receber novo pedido
102. Aceitar ou recusar pedido
103. Alterar status do pedido manualmente
104. Assignar entregador para o pedido
105. Detalhes completos do pedido (itens, endereço, pagamento)
106. Tempo decorrido por pedido
107. Chat/observações internas por pedido
108. Imprimir comanda do pedido (via impressora térmica)
109. Cancelar pedido com motivo
110. Estimativa de tempo configurável por pedido

### 📊 ÁREA MANAGER — Relatórios e Analytics

111. Dashboard com KPIs: pedidos do dia, receita, ticket médio
112. Gráfico de pedidos por hora (curva de demanda)
113. Relatório de pedidos por período (diário / semanal / mensal / customizado)
114. Filtro de relatório por forma de pagamento
115. Ranking de pizzas mais vendidas
116. Ranking de bebidas mais vendidas
117. Total de receita por período
118. Comparação de períodos (ex: esta semana vs semana passada)
119. Exportar relatório em PDF
120. Exportar relatório em CSV/Excel
121. Relatório de cancelamentos (motivo + valor)
122. Ticket médio por período
123. Número de clientes novos vs recorrentes
124. Relatório por entregador (número de entregas, tempo médio)
125. Mapa de calor de bairros com mais pedidos

### 🛵 ÁREA MANAGER — Gestão de Entregadores

126. Cadastro de entregadores
127. Status do entregador: Disponível / Em entrega / Folga
128. Histórico de entregas por entregador
129. Avaliação média do entregador pelos clientes
130. Atribuição automática de pedidos ao entregador disponível

### 🔔 ÁREA MANAGER — Configurações do Sistema

131. Configurar horário de funcionamento
132. Configurar área de entrega (bairros atendidos ou raio em km)
133. Taxa de entrega por bairro/zona
134. Pedido mínimo configurável
135. Mensagem de aviso (ex: "Fechado hoje" ou "Demora 60 min por alta demanda")
136. Configurar tempo estimado de entrega padrão
137. Gerenciar cupons de desconto
138. Banners e promoções da home
139. Configurar formas de pagamento aceitas
140. Página de informações da pizzaria (endereço, telefone, redes sociais)
141. Backup/exportação dos dados do sistema

### 💬 FUNCIONALIDADES TRANSVERSAIS / TÉCNICAS

142. Sistema responsivo (funciona em desktop e mobile browser)
143. Modo escuro (dark mode)
144. Suporte a múltiplos idiomas (PT-BR obrigatório)
145. PWA — instalável como app no celular via browser
146. Notificações push via browser (status do pedido)
147. Atualização em tempo real via WebSocket (pedidos no painel)
148. Logs de auditoria das ações do manager
149. Backup automático dos dados
150. LGPD — política de privacidade e consentimento de dados

