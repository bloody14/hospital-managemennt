const fs = require('fs');
const path = require('path');

const screens = [
  { file: 'admin-panel.html', route: 'admin' },
  { file: 'appointment-booking.html', route: 'appointment' },
  { file: 'doctor-dashboard.html', route: 'doctor' },
  { file: 'patient-dashboard.html', route: 'patient' },
  { file: 'chat-consultation.html', route: 'chat' },
];

function convertHtmlToJsx(html) {
  // Extract body content
  let bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let content = bodyMatch ? bodyMatch[1] : html;

  // Replace class with className
  content = content.replace(/class=/g, 'className=');

  // Replace for with htmlFor
  content = content.replace(/for=/g, 'htmlFor=');

  // Ensure self-closing tags
  content = content.replace(/<img([^>]*[^/])>/g, '<img$1 />');
  content = content.replace(/<input([^>]*[^/])>/g, '<input$1 />');
  content = content.replace(/<br([^>]*[^/])?>/g, '<br />');
  content = content.replace(/<hr([^>]*[^/])?>/g, '<hr />');

  // Convert inline styles
  content = content.replace(/style="([^"]*)"/g, (match, styleString) => {
    const styles = styleString.split(';').filter(s => s.trim().length > 0);
    const styleObj = {};
    styles.forEach(s => {
      let [key, value] = s.split(':');
      if (key && value) {
        key = key.trim().replace(/-([a-z])/g, (m, letter) => letter.toUpperCase());
        styleObj[key] = value.trim().replace(/'/g, '"');
      }
    });
    return `style={${JSON.stringify(styleObj).replace(/"/g, "'")}}`;
  });

  // Convert SVG properties
  content = content.replace(/stroke-width/g, 'strokeWidth');
  content = content.replace(/stroke-linecap/g, 'strokeLinecap');
  content = content.replace(/stroke-linejoin/g, 'strokeLinejoin');
  content = content.replace(/fill-rule/g, 'fillRule');
  content = content.replace(/clip-rule/g, 'clipRule');

  // Convert HTML comments to JSX comments
  content = content.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

  return content;
}

screens.forEach(({ file, route }) => {
  const filePath = path.join(__dirname, 'stitch_screens', file);
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  
  const rawHtml = fs.readFileSync(filePath, 'utf-8');
  let jsxContent = convertHtmlToJsx(rawHtml);
  
  // Clean up potential unclosed elements like <param> or <meta> lingering in body
  jsxContent = jsxContent.replace(/<meta[^>]*>/g, '');
  jsxContent = jsxContent.replace(/<link[^>]*>/g, '');

  const pageComponent = `
import Link from 'next/link';

export default function ${route.charAt(0).toUpperCase() + route.slice(1)}Page() {
  return (
    <>
      ${jsxContent}
    </>
  );
}
`;

  const dirPath = path.join(__dirname, 'app', route);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  fs.writeFileSync(path.join(dirPath, 'page.tsx'), pageComponent);
  console.log(`Generated app/${route}/page.tsx`);
});
