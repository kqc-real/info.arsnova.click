const destination = new URL('https://info.arsnova.eu/');
const projectPath = '/info.arsnova.click';
const isProjectPreview = window.location.hostname === 'kqc-real.github.io' &&
  (window.location.pathname === projectPath || window.location.pathname.startsWith(projectPath + '/'));

destination.pathname = isProjectPreview
  ? window.location.pathname.slice(projectPath.length) || '/'
  : window.location.pathname;
destination.search = window.location.search;
destination.hash = window.location.hash;

window.location.replace(destination.href);
