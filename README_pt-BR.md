<p align="center"><a href="https://dataease.io"><img src="https://dataease.oss-cn-hangzhou.aliyuncs.com/img/dataease-logo.png" alt="DataEase" width="300" /></a></p>
<h3 align="center">DataEase em português do Brasil — painéis e indicadores de BI</h3>

<p align="center">
  <a href="/README.md">中文</a> ·
  <a href="/docs/README.en.md">English</a> ·
  <a href="/README_pt-BR.md">Português (Brasil)</a>
</p>

------------------------------

## O que é o DataEase?

O [DataEase](https://github.com/dataease/dataease) é uma ferramenta de código aberto de inteligência de negócios (BI). Ela permite conectar fontes de dados, montar gráficos por arrastar e soltar e publicar painéis e telões para acompanhamento de indicadores.

Este repositório é uma adaptação para **português do Brasil (pt-BR)**, pensada para uso em órgãos públicos brasileiros e alinhada ao catálogo **BBSIA — Banco Brasileiro de Soluções de IA para a Gestão Pública**. A base é o código oficial do DataEase, ramo `dev-v3`.

**O DataEase oferece:**

- Código aberto, instalação simples e evolução contínua;
- Interface visual para análise, sem exigir programação no uso cotidiano;
- Conexão com bancos OLTP/OLAP, arquivos Excel/CSV e APIs;
- Compartilhamento de painéis com controle de acesso;
- Assistente de IA para SQL, campos calculados e montagem de painéis.

## O que foi adaptado para pt-BR

1. **Interface web em português do Brasil como idioma padrão.**  
   O pacote `pt-BR` cobre a interface Vue.js. Navegadores configurados como `pt`, `pt-BR` ou `pt-PT` abrem automaticamente em português do Brasil. O seletor continua oferecendo `Português (Brasil)`, `English`, `简体中文` e `繁體中文`.

2. **Formatação numérica brasileira (`1.234,56`).**  
   Com o idioma `pt-BR`, gráficos e tabelas usam ponto como separador de milhar e vírgula como separador decimal. Os idiomas `en` e `zh-CN` mantêm o formato `1,234.56`.

3. **Assistente de IA e mensagens do backend em pt-BR.**  
   Os prompts de SQL, campos calculados e montagem de painéis pedem respostas em português do Brasil. As mensagens do backend usam o pacote `core_pt_BR.properties`.

O logotipo do DataEase e os avisos de copyright da FIT2CLOUD permanecem intactos, conforme a licença.

## Como subir com Docker

### Pré-requisitos

- Linux com Docker e Docker Compose
- 2 CPUs e 4 GB de RAM, no mínimo
- Porta `8100` livre (ou outra porta definida na instalação)

### Instalação com o instalador oficial

Baixe o pacote da [comunidade FIT2CLOUD](https://community.fit2cloud.com/#/products/dataease/downloads) ou use o instalador deste repositório após gerar a imagem.

```bash
# Instalação a partir do instalador
tar zxvf dataease-offline-installer-v3.x.x.tar.gz
cd dataease-offline-installer-v3.x.x
bash install.sh
```

Depois da instalação:

- URL: `http://<servidor>:8100`
- Usuário: `admin`
- Senha: a senha inicial é gerada na instalação (consulte a saída do instalador). Em versões anteriores o padrão era `DataEase@123456`.

### Compose de referência

Os arquivos em `installer/dataease/` descrevem os serviços Docker (aplicação, MySQL, APISIX). Ajuste `install.conf` e suba os serviços com o `dectl` do instalador.

```bash
# Exemplo após a instalação padrão
cd /opt/dataease3.0
./bin/dectl status
```

Para desenvolvimento a partir do código:

1. Compile o backend (`mvn` no diretório raiz e em `core`).
2. Compile o frontend em `core/core-frontend` (`npm install` e `npm run build:base`).
3. Suba MySQL e a aplicação conforme `installer/dataease/docker-compose.yml`.

## Créditos e licença

- Código original: [dataease/dataease](https://github.com/dataease/dataease), FIT2CLOUD.
- Esta adaptação pt-BR preserva `LICENSE`, `COPYING` e os avisos originais de copyright.

O DataEase V3 usa a **FIT2CLOUD Open Source License**: GPLv3 modificada, com condições adicionais. Em especial:

- **Não é permitido remover nem alterar o logotipo ou as informações de copyright** do DataEase na interface;
- Obras derivadas devem cumprir a GPLv3.

Texto completo: [LICENSE](LICENSE) e [COPYING](COPYING).

Uso comercial da marca ou licenciamento comercial: support@fit2cloud.com.
