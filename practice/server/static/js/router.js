// Hash router with a pluggable renderer.

let renderer = null;

export function setRenderer(fn) {
  renderer = fn;
}

export function currentRoute() {
  const raw = location.hash.startsWith("#/") ? location.hash.slice(2) : "";
  const [name, id] = raw.split("/");
  return { name: name || "map", id };
}

export function navigate(path) {
  const target = path.startsWith("#") ? path : `#/${String(path).replace(/^\//, "")}`;
  if (location.hash === target) {
    if (renderer) renderer();
  } else {
    location.hash = target;
  }
}

export function rerender() {
  if (renderer) renderer();
}
