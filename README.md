# Shyam · Personal portfolio

[Open portfolio](https://samx-me.vercel.app/) · [Projects](https://samx-me.vercel.app/#work) · [Research interests](https://samx-me.vercel.app/#research) · [Contact](https://samx-me.vercel.app/#contact)

I study Computer Science at SAITM and Data Science at IIT Madras. This site brings together the tools I build for my own learning and the questions I’m exploring about reliable AI agents.

![samX.me desktop preview](docs/preview.webp)

## Featured projects

| Project | What you can try |
| --- | --- |
| [SamXStudy](https://samxstudy.vercel.app/) | Organise syllabus topics, look up past papers and plan study sessions. [Source](https://github.com/samx/samXstudy) |
| [samXtype](https://samxtype.vercel.app/) | Practise key transitions, follow guided lessons and test your speed. [Try the portfolio drill](https://samx-me.vercel.app/#samxtype) |
| [samX Papers](https://samxstudy.vercel.app/#pyq) | Practise past questions. [Source](https://github.com/samx/samX-Papers) |
| [samXnotes](https://samxstudy.vercel.app/notes/) | Browse subject notes inside Study. |
| [samXgit](https://github.com/samx/samXgit#quick-start) | Preview and publish changes locally. |
| [samXlabs](https://samxlabs.vercel.app/) | Try demos and explore public commits. |

## Local development

Serve the repository root with `python -m http.server 8000` and open http://localhost:8000. No package install, build command or environment variables are needed.

| File | Purpose |
| --- | --- |
| `index.html` | Profile, education, project cards, research and links |
| `styles.css` | Responsive layout, recessed portrait, themes and reduced-motion styles |
| `app.js` | Navigation, filters, theme preference, preview dialog and typing drill |
| `assets/` | Portrait, project artwork, college crests and technology icons |

## Release checks

Run `node --check app.js`. Check mobile navigation, keyboard focus, both themes and reduced motion. Open the study screenshot, then test the typing drill with a typo, a correct entry and Reset. Vercel deploys from `main`.

The demo scores characters by position in the browser. It does not save typing input. Theme preference is stored locally when available.

## Credits

Technology icons come from [Devicon](https://github.com/devicons/devicon). Institutional and product marks belong to their respective owners.
