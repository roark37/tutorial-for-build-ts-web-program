// build/utils.js
function greet(name) {
  return `\u4F60\u597D\uFF0C${name}\uFF01`;
}

// build/main.js
var app = document.querySelector("#app");
if (app) {
  app.textContent = greet("TypeScript");
}
