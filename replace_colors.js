const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

// The new gradient stops
// stop 1: #ec5b13 (primary)
// stop 2: #ff8a50 (lighter orange)
// We will replace stop-color="#8b5cf6" with stop-color="#ec5b13"
// We will replace stop-color="#0ea5e9" with stop-color="#ff8a50"

// Generate base64 favicon using the same SVG but colored
let faviconSvg = `<svg viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='faviGrad' x1='0%25' y1='100%25' x2='100%25' y2='0%25'><stop offset='0%25' stop-color='%23ec5b13' /><stop offset='100%25' stop-color='%23ff8a50' /></linearGradient></defs><path d='M4 19V6.2C4 5.08 4.9 4.2 6 4.2H9.5C10.7 4.2 11.75 4.8 12 5.8C12.25 4.8 13.3 4.2 14.5 4.2H18C19.1 4.2 20 5.08 20 6.2V19' stroke='url(%23faviGrad)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><path d='M12 5.8V19' stroke='url(%23faviGrad)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><path d='M4 19H9.5C10.6 19 11.6 18.25 12 17.2C12.4 18.25 13.4 19 14.5 19H20' stroke='url(%23faviGrad)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></svg>`;

const faviconEncoded = encodeURIComponent(faviconSvg).replace(/'/g, "%27").replace(/"/g, "%22");
const faviconLine = `\n    <link rel="icon" href="data:image/svg+xml,` + faviconEncoded + `" type="image/svg+xml">`;

for (const file of htmlFiles) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    // Make sure we only add one favicon link
    content = content.replace(/<link rel="icon".*?>\n?/g, ''); // remove old if any
    content = content.replace(/(<title>.*?<\/title>)/i, `$1${faviconLine}`);

    // Replace gradient colors
    content = content.replace(/stop-color="#8b5cf6"/g, 'stop-color="#ec5b13"');
    content = content.replace(/stop-color="#0ea5e9"/g, 'stop-color="#ff8a50"');

    fs.writeFileSync(path.join(dir, file), content, 'utf8');
    console.log(`Updated ${file}`);
}
