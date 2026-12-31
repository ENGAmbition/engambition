# Engineering Ambition

The website of Engineering Ambition, a team of student developers and designers who build software. A 3D app comes together layer by layer as you scroll.

It's live at https://engambition.github.io/engambition/

![The home page](docs/screenshot.jpg)

Built with Next.js, React, TypeScript, Tailwind CSS and three.js.

## Run it

You need Node 22 or later.

```sh
npm install
npm run dev
```

Then open http://localhost:3000/engambition

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Runs the site while you work on it  |
| `npm run build`     | Builds the finished site into `out` |
| `npm run lint`      | Checks the code with ESLint         |
| `npm run typecheck` | Checks the types                    |
| `npm run format`    | Formats everything with Prettier    |

## How it deploys

GitHub Actions checks every pull request. When something is merged to `main`, it builds the site and puts it on GitHub Pages. This needs Settings > Pages > Source set to GitHub Actions, once.

The address is set in `src/config/site.ts`. If the repo is renamed, change `BASE_PATH`. For a custom domain, set `BASE_PATH` to `""` and `SITE_ORIGIN` to the domain.

## Where things live

| Folder           | What's in it                                                         |
| ---------------- | -------------------------------------------------------------------- |
| `src/data`       | The words on the page: steps, projects, tools, team and large titles |
| `src/components` | The parts of the page                                                |
| `src/scene`      | The 3D app: layers, bolts, lights, scrolling and dragging            |
| `src/app`        | The pages, styles, icons and share image                             |
| `src/config`     | The name, description and address of the site                        |

## Adding a tool or changing a large title

The largest lines are as wide as the page, so each one stores how wide its text is. To measure a new line, open the site, paste this in the browser console and copy the two numbers:

```js
function measure(text, transform = "none") {
  const line = document.body.appendChild(document.createElement("span"));

  line.textContent = text;
  line.style.cssText = `position: absolute; white-space: nowrap; font-weight: 900; font-size: 1000px; text-transform: ${transform}`;

  const [wide, narrow] = ["150%", "80%"].map((stretch) => {
    line.style.fontStretch = stretch;

    return line.offsetWidth / 1000;
  });

  line.remove();

  return { wide, narrow };
}

measure("TypeScript");
measure("Ambition", "uppercase");
```
