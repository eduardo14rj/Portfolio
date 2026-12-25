# Publicação no GitHub Pages

O site é publicado em https://eduardo14rj.github.io/Portfolio/ a partir da branch `main` deste repositório.

O workflow [Publicar Portfolio2.0](https://github.com/eduardo14rj/Portfolio/actions/workflows/build.yml) fica no repositório Portfolio, responsável pelo endereço. Ele consulta a branch main a cada 15 minutos, gera a exportação estática do Next.js e publica novas versões no GitHub Pages. O agendamento pode sofrer atrasos do GitHub Actions.

Para acompanhar uma publicação, consulte as [execuções do workflow](https://github.com/eduardo14rj/Portfolio/actions/workflows/build.yml). O GitHub Pages hospeda arquivos estáticos; rotas de API do Next.js precisam de um servidor separado.
