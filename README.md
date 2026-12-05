# ethanwong.ca

My academic site. Live at [ethanwong.ca](https://ethanwong.ca).

TypeScript compiled with `tsc`. No framework and no bundler; the browser loads the output as native ES modules. `npm run build` also renders the content into `index.html`, so it's in the page source for search engines and link previews. The email is the one exception: it's added in the browser, to keep it away from scrapers.

## Updating the content

Everything the site says is in [`src/content.ts`](src/content.ts). It's typed, so `npm run build` tells you if something is missing or misspelled.

- `PROFILE`: name, sidebar lines and links. A link with an empty `url` is hidden.
- `NEWS`, `PUBLICATIONS`, `INDUSTRY`, `RESEARCH`, `EDUCATION`, `TALKS`, `TEACHING`: the lists. Newest first.
- `PAGES`: the tabs and the sections on each, in order. Numbers (`01`, `2.1` …) are generated from this order.
- An empty list hides its section (unless it has `whenEmpty`, like Papers' "Coming soon."), and a tab with nothing in it is hidden.
- Search for `TODO` to find the placeholders.
- In a publication's authors, write your own name exactly as `PROFILE.name` and it's bolded.

Text can be coloured without being a link: `blue("…")` for industry and `pink("…")` for people and institutions. Links take the same colours with `tone: "pink"`.

The photo is `public/headshot.jpg`. Colours, fonts and spacing are the variables at the top of [`public/styles/site.css`](public/styles/site.css).

## The noodle shop

`shop.html` (linked at the bottom of every page) is the old pixel noodle shop with a little runner game: press space or tap to jump the animal over things on the floor. Its code is in `src/shop/`, and it reads your name from `content.ts`. Best scores are kept in the visitor's browser only.

## Running it

Needs Node 22.18 or newer (it runs the `.ts` scripts directly).

```bash
npm install         # once
npm start           # http://localhost:3000, recompiles on save
npm run typecheck   # type-check only
npm run deploy      # builds into build/ and publishes it to the gh-pages branch
```

## Structure

```plaintext
public/               # copied as-is to the site root
  index.html          #   page shell (markup only)
  shop.html           #   noodle shop page shell
  styles/site.css     #   all styles; design tokens at the top
  styles/shop.css     #   noodle shop styles
  headshot.jpg, 404.html, CNAME, manifest.json, robots.txt
src/
  content.ts          # all the content
  types.ts            # the shape of that content
  main.ts             # entry: adds the email, hash routing (#experience …)
  render/
    html.ts           #   escaping and link helpers
    sections.ts       #   one renderer per section kind, plus numbering
    site.ts           #   the nav and every page (pre-rendered by the build)
    sidebar.ts
    links.ts          #   sidebar links, incl. the split-up email
  shop/               # the noodle shop page
    main.ts           #   entry: builds the scene, game loop, input
    game.ts           #   the runner game
    sprites.ts        #   animals and obstacles
    scenery.ts        #   static art: the view and the room
    ambient.ts        #   petals, steam, lanterns, flytrap
    layout.ts         #   wide and tall (phone) layouts
    pixel.ts          #   drawing helpers
scripts/
  build.ts            # public/ → build/, src/ → build/js/, content → index.html
  dev.ts              # local server + tsc --watch
```
