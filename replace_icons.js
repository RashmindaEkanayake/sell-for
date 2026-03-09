const fs = require('fs');
const path = require('path');

const dir = __dirname;
const htmlFiles = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const faviconLine = `\n    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ec5b13' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z'></path><path d='M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z'></path></svg>" type="image/svg+xml">`;

// Old svg regex matches any block containing the path M4 4H17.3334...
const oldPath = 'M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z';

for (const file of htmlFiles) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    // Add favicon if not already present
    if (!content.includes('rel="icon"')) {
        content = content.replace(/(<title>.*?<\/title>)/i, `$1${faviconLine}`);
    }

    // Since the SVG format can vary with whitespace, we can do a match for the whole SVG
    content = content.replace(/<svg\s+class="([^"]+)"[\s\S]*?<path\s+d="M4\s+4H17\.3334V17\.3334H30\.6666V30\.6666H44V44H4V4Z"[\s\S]*?<\/svg>/gi,
        (match, classes) => {
            return `<svg class="${classes}" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                        </svg>`;
        }
    );

    fs.writeFileSync(path.join(dir, file), content, 'utf8');
    console.log(`Updated ${file}`);
}
