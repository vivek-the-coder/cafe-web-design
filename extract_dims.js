const fs = require('fs');
const html = fs.readFileSync('c:/Users/HP/Music/cafe/index.html', 'utf8');

// The hero images container in Framer usually has a specific class or inline style
// Let's extract any CSS rules defining height near 'vw' or 'vh' or 'px' for large containers
const heights = html.match(/height:\s*(?:min-content|\d+px|\d+vh|\d+vw)[^;]*;/g);
if (heights) {
    const unique = [...new Set(heights)];
    console.log("Unique heights found:");
    console.log(unique);
}

// Let's also find grid templates
const grids = html.match(/grid-template-columns:[^;]+;/g);
if (grids) {
    console.log("Grid templates found:");
    console.log([...new Set(grids)]);
}
