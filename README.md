# arifjamaluddin.github.io

My personal site: a small 3D lagoon you can surf around, built with [three.js](https://threejs.org).

Live at https://arifjamaluddin.github.io

- `index.html` holds the page and all of the scene code. There is no build step.
- Text for each stop is in the `STOPS` list near the top of the scripts.
- `about/` is the normal, readable page: career, projects, surfing and contact.
- `spots.js` is the list of surf spots on the globe. Add a line to add a spot. `globe.js` draws it.
- `connect.js` is the contact form. It sends through [Web3Forms](https://web3forms.com) once its public form key is filled in.
- `vendor/three` is three.js r170 (MIT).
- `Interactive3DCharacter` is an older demo from 2020, based on a Codrops tutorial.

Run it locally with `python3 -m http.server`, then open http://localhost:8000.

Coastlines on the globe come from [Natural Earth](https://www.naturalearthdata.com) (public domain).
