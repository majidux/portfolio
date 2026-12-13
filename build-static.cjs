const { copyFileSync, mkdirSync } = require("node:fs");

mkdirSync("build", { recursive: true });
copyFileSync("public/ride.html", "build/index.html");
for (const file of ["Caveat.ttf", "Caveat-OFL.txt"]) {
  copyFileSync("public/" + file, "build/" + file);
}
