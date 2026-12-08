# CRM Rovya · demonstração

A demo abre em `/demos/crm-rovya/`, com o mesmo aplicativo e o mesmo CSS do CRM. A conta fictícia Alex tem acesso integral. Os dados e anexos criados ficam em memória e voltam ao estado inicial ao recarregar.

## Origem e adaptações

- `index.html` é o `app.html` da pasta `C:/Users/respawn/Desktop/sessão sa/crm/`. Mantém a navegação, os estilos, as fontes Inter e Cormorant Garamond do Google Fonts, o assistente e o layout móvel. A versão demo inclui a ponte, abre direto no aplicativo, troca o botão de saída por reinício e deixa de carregar a abertura do login e os metadados de PWA.
- `app.css`, `comercial.css` e os módulos do produto foram copiados da mesma pasta. `app.js` e `util.js` usam armazenamento em memória, dispensam autenticação real e retiram o comportamento de service worker, cópia offline e Web Push. `app.js`, `aviso.js` e `tarefas.js` notificam a ponte no momento das ações.
- `img/` mantém os recursos visuais do aplicativo, incluindo marca e personagem do assistente. Foram omitidos vídeos e imagens exclusivos da entrada e ícones de instalação.
- `config.js` implementa consultas, relacionamentos, escritas, anexos e Google Agenda em memória, inspirado na interface do mock de testes. Os dados de `fixtures.js` são novos. As datas relativas são calculadas ao abrir a demo. A pasta `supabase/` fica fora do processo.
- Google Agenda tem compromissos fictícios e permite criá-los, editá-los e removê-los em memória. O assistente usa resposta local. Operações externas como Drive, Trello, Gmail, Portal, Meet, WhatsApp e notificações têm resposta de indisponibilidade. A CSP bloqueia conexões, frames, formulários externos e recursos de terceiros, com exceção das folhas de estilo e fontes do Google Fonts. Links externos da interface recebem um aviso local.

## Passos da ponte

1. dica: "Arraste a Padaria Bom Grão de Primeiro contato para Proposta enviada." · rota: "#/funil" · acao: "lead-movido"
2. dica: "Em Clientes, abra a ficha de Marina Alves, da Padaria Bom Grão." · rota: "#/clientes" · acao: "ficha-aberta"
3. dica: "Em Produção, mova o Carrossel da semana de Em revisão para Aprovado." · rota: "#/producao" · acao: "peca-aprovada"
4. dica: "Marque Conferir briefing da Padaria como concluída." · rota: "#/tarefas" · acao: "tarefa-concluida"

## Como regenerar

Copie os módulos, os estilos e os recursos de interface do CRM para uma cópia de trabalho. Compare `index.html` com `app.html`, preserve as adaptações descritas acima e reaplique as diferenças em `app.js`, `util.js`, `aviso.js` e `tarefas.js`. Preserve `config.js` e `fixtures.js` da demo. O servidor estático do portfólio já entrega a pasta local, sem build.

Com Playwright e Pillow já disponíveis no ambiente, execute este trecho na raiz do portfólio para refazer as duas capas do Início. Ele ajusta a qualidade apenas se atingir o limite de tamanho.

```python
from io import BytesIO
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

pasta = Path('demos/crm-rovya')
url = 'http://localhost:8765/demos/crm-rovya/'

with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome')
    for arquivo, largura, altura, limite in [
        ('capa.webp', 1280, 800, 150000),
        ('capa-m.webp', 390, 844, 100000),
    ]:
        page = browser.new_page(
            viewport={'width': largura, 'height': altura},
            device_scale_factor=1, is_mobile=largura < 760, has_touch=largura < 760,
        )
        page.goto(url)
        page.locator('main h1').wait_for()
        page.evaluate('document.fonts.ready')
        imagem = Image.open(BytesIO(page.screenshot())).convert('RGB')
        for qualidade in range(87, 29, -5):
            saida = BytesIO()
            imagem.save(saida, 'WEBP', quality=qualidade, method=6)
            if saida.tell() <= limite:
                (pasta / arquivo).write_bytes(saida.getvalue())
                break
        else:
            raise RuntimeError(f'{arquivo} ultrapassou o limite')
        page.close()
```
