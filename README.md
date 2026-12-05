# EntrevistaJá

App para treinar entrevistas de jovem aprendiz, feito para o Trabalho 3 de Programação para Dispositivos Móveis (Univali). Ele atende o projeto de extensão Programa Jovem Aprendiz Univali.

São cartões com perguntas comuns em entrevistas. Tocando no cartão ele vira e mostra dicas e um exemplo de resposta. As perguntas estão em três níveis (Fácil, Médio e Difícil) e no fim de cada nível aparece a nota de 0 a 10 (aprova com 6).

**Integrantes:** Andrey Felsky, Daniel Uesler de Brito e Wallacy Alvarenga

## Testar

- **Navegador:** https://wallacyalva.github.io/entrevista-ja/
- **Android:** baixe o `EntrevistaJa.apk` em [Releases](../../releases) e instale no celular (o Android pede para permitir apps de fontes desconhecidas).
- **Expo Go:** rode o projeto como abaixo e leia o QR code.

## Rodar o projeto

Precisa do Node.js no computador e do app Expo Go no celular.

```bash
npm install
npx expo start
```

Leia o QR code com o Expo Go ou aperte `w` para abrir no navegador. Se o celular não conectar, use `npx expo start --tunnel`.

## Tecnologias

- React Native com Expo (SDK 58)
- Animações com `Animated`
- Sem back-end: os dados ficam em memória (`useState`). Em `src/config.js` dá para mudar para salvar o histórico num arquivo no celular.

## Pastas

- `App.js`: troca de telas e estado do app
- `src/screens/`: telas
- `src/components/`: cartão, botão e barra de progresso
- `src/data/`: perguntas (um JSON por nível) e histórico
- `prints/`: prints das telas
