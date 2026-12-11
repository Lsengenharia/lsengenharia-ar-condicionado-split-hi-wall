# LS Engenharia e Climatização

Landing page responsiva para serviços de ar-condicionado Split Hi-wall, desenvolvida com HTML5, Bootstrap 5, CSS3 e JavaScript. As duas imagens da página são recortes otimizados da referência enviada.

## Abrir a página

É possível abrir `index.html` no navegador. Para servir por HTTP na pasta do projeto, execute:

```bash
python3 -m http.server 3000
```

Depois, acesse `http://localhost:3000`. O Bootstrap, os ícones e a fonte são carregados por CDN, então a conexão com a internet é necessária para esses recursos externos.

## Configurar o WhatsApp

Edite `script.js` e preencha `WHATSAPP_PHONE` com o número comercial no formato internacional, usando apenas algarismos. Exemplo: `5511999999999` (55 + DDD + número). Sem esse valor, os botões abrem o WhatsApp com a mensagem pronta para o visitante escolher o contato.

## Arquivos

- `index.html`: conteúdo e estrutura da landing page.
- `styles.css`: tema, identidade visual e regras responsivas.
- `script.js`: comportamento dos links de WhatsApp e do menu móvel.
- `assets/`: imagens e favicon.
- `manus-routes.json`: rota da página para a prévia gerenciada.
