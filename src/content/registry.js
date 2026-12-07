// Auto-discovers blog posts under ./thoughts/<slug>/. To add a new post, create a new
// directory with a meta.js (title, date, summary) and an index.jsx (default-exported
// React component) — no registration needed anywhere else.
const metaModules = import.meta.glob("./thoughts/*/meta.js", { eager: true });
const componentModules = import.meta.glob("./thoughts/*/index.jsx", {
  eager: true,
});

function slugFromPath(path) {
  return path.match(/\.\/thoughts\/([^/]+)\//)[1];
}

const posts = Object.entries(metaModules).map(([path, mod]) => {
  const slug = slugFromPath(path);
  const componentPath = `./thoughts/${slug}/index.jsx`;
  return {
    ...mod.default,
    slug,
    Component: componentModules[componentPath].default,
  };
});

posts.sort((a, b) => new Date(b.date) - new Date(a.date));

export default posts;
