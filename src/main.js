import p5 from "p5";

const sketches = import.meta.glob(
  "../sketches/**/sketch.js"
);

const paths = Object.keys(sketches).sort().reverse();

let instance;

async function loadSketch(path) {
  instance?.remove();

  const { default: sketch } = await sketches[path]();

  instance = new p5(
    sketch,
    document.getElementById("canvas")
  );
}

const select = document.getElementById("sketches");

for (const path of paths) {
  const date = path
    .replace("../sketches/", "")
    .replace("/sketch.js", "")
    .replaceAll("/", "-");

  select.add(new Option(date, path));
}

select.addEventListener("change", () => {
  loadSketch(select.value);
});

if (paths.length) {
  loadSketch(paths[0]);
}
