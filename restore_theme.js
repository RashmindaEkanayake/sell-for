const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const themeReplacement = `colors: {
                        "primary": "#ec5b13",
                        "background-light": "#f8f6f6",
                        "background-dark": "#221610",
                    }`;

for (const file of htmlFiles) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    // Replace ANY tailwind colors block with the correct orange theme
    content = content.replace(/colors:\s*\{[^}]+\}/, themeReplacement);

    // Just in case there are still purple/blue stops, ensure they are orange
    content = content.replace(/stop-color="%238b5cf6"/g, 'stop-color="%23ec5b13"');
    content = content.replace(/stop-color="%230ea5e9"/g, 'stop-color="%23ff8a50"');

    content = content.replace(/stop-color="#8b5cf6"/g, 'stop-color="#ec5b13"');
    content = content.replace(/stop-color="#0ea5e9"/g, 'stop-color="#ff8a50"');

    // Make sure SVG stroke is url(#logoGrad) or the appropriate gradient, and doesn't rely on stroke-white
    content = content.replace(/group-hover:stroke-white/g, 'group-hover:opacity-80');

    fs.writeFileSync(path.join(dir, file), content, 'utf8');
    console.log(`Updated theme and logo in ${file}`);
}
