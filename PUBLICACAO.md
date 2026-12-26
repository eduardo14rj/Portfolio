# Publicação no GitHub Pages

O site é publicado em https://eduardo14rj.github.io/Portfolio/ a partir da branch `main` deste repositório.

O workflow [Publicar no GitHub Pages](https://github.com/eduardo14rj/Portfolio/actions/workflows/nextjs.yml) é executado a cada push na branch `main`. Ele gera a exportação estática do Next.js e publica o resultado no GitHub Pages usando as permissões temporárias do GitHub Actions, sem token pessoal.

Para acompanhar uma publicação, consulte as [execuções do workflow](https://github.com/eduardo14rj/Portfolio/actions/workflows/nextjs.yml). O GitHub Pages hospeda arquivos estáticos; rotas de API do Next.js precisam de um servidor separado.
