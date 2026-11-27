# Rocha Excellence

Site institucional da **Rocha Excellence Odontologia e Estética**, de Barra Mansa (RJ),
sob responsabilidade técnica da Dra. Érica da Rocha Bastos (CRO 27010/RJ).

Site estático em HTML, CSS e JavaScript, sem dependências nem etapa de build.

## Estrutura

```
site/
├── index.html      pagina unica
├── styles.css      estilos (paleta no topo do arquivo)
├── main.js         menu, carrossel, FAQ, scroll reveal
├── favicon.svg
├── LEIA-ME.md      documentacao de manutencao
└── img/            imagens tratadas e logo
```

## Rodar localmente

```bash
cd site && python3 -m http.server 8000
```

Depois abra <http://localhost:8000>.

## Antes de publicar

O número de WhatsApp em `site/index.html` é provisório (`5524999999999`).
Consulte `site/LEIA-ME.md` para a lista completa de itens a conferir.

## Imagens

As fotos de pacientes versionadas aqui são as versões tratadas usadas no site,
publicadas mediante autorização de uso de imagem. Os arquivos originais em alta
resolução não são versionados (ver `.gitignore`).
