# My Journey as a Computer Science Student

A responsive personal blog and portfolio built from scratch with HTML, CSS, and vanilla JavaScript. No build step, framework, or CMS is required.

## Run locally

1. Download or clone this project.
2. Open `index.html` in a browser, or start a local static server from the project folder. On Windows, use:

   ```sh
   py -m http.server 8000
   ```

   If the Python launcher is unavailable, use:

   ```sh
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

The site uses Google Fonts when an internet connection is available and falls back to system fonts otherwise.

## Personalize before publishing

- Replace dates and the other remaining bracketed placeholders throughout the HTML files.
- Add your real coursework, projects, responsibilities, and reflections where prompted. Do not publish invented personal experiences or confidential company/customer information.
- Replace `[Your Email]`, `[LinkedIn URL]`, and `[GitHub URL]` with your own contact details and profile URLs.
- In `about.html`, replace the profile illustration with a portrait if you want to use one.
- The contact form validates fields in the browser only. It does not send or save messages; configure a trusted form service or your own backend if you need submissions.

## Project structure

```text
index.html
about.html
journey.html
ojt.html
reflection.html
contact.html
css/
  styles.css
js/
  main.js
```

## GitHub setup

From the project directory:

```sh
git init
git add .
git commit -m "Build student journey blog"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Create an empty repository on GitHub first, then replace the example remote URL with its URL. Keep personal contact information private until you choose to publish it.

## Deploy with Vercel or Netlify

1. Push the project to GitHub using the steps above.
2. Sign in to [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/) and import the GitHub repository.
3. Select the repository. This is a static site: leave the build command empty and use the repository root (`.`) as the output/publish directory.
4. Deploy. The hosting provider will display the generated live URL when the deployment finishes.
5. To use a custom domain, configure it in the project’s domain settings on the hosting provider.
