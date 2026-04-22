const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const startIdx = indexHtml.indexOf('<!-- Workshop Robot Background -->');
const svgCloseIdx = indexHtml.indexOf('</svg>', startIdx);
const endIdx = indexHtml.indexOf('</div>', svgCloseIdx) + 6;
const robotHTML = indexHtml.substring(startIdx, endIdx);

const files = ['tentang.html', 'portofolio.html', 'layanan.html', 'kontak.html'];
files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    if (!content.includes('id="workshopRobot"')) {
        content = content.replace(
            '<div class="cursor-glow" id="cursorGlow"></div>',
            '<div class="cursor-glow" id="cursorGlow"></div>\n\n  ' + robotHTML
        );
        fs.writeFileSync(f, content);
        console.log('Injected into ' + f);
    }
});
