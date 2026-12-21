# saithethmuu.com

Personal academic website of Sai Thet Hmuu. A static site with no build step.

```
public/
  index.html        home page
  gallery.html      photo gallery
  css/              style.css (home), gallery.css (gallery)
  js/               theme.js (light/dark switch), gallery.js
  images/           photos and posters
  assets/           CV (PDF)
vercel.json         tells Vercel to publish the public/ folder
```

Deploy: import the repository into Vercel. Framework preset "Other", no build command.
The output directory is read from `vercel.json`.
