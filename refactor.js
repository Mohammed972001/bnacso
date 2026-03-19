const fs = require('fs');
const path = require('path');

const files = ['index.html', 'about.html', 'portfolio.html', 'job-apply.html'];

for (const file of files) {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf8');

  // We want to replace the whole top-bar + header-inner start with the new structure.
  // The structure to capture logic:
  // 1. Find <div class="top-bar"> ... </div>
  // 2. Find <header class="header" id="site-header"> ... <div class="header-inner">
  // 3. Find Logo block
  // 4. Find the rest
  
  // Actually, since they all follow the same pattern roughly, we can use regex.
  const regex = /<div class="top-bar">([\s\S]*?)<\/div>\s*<!-- ============================================================\s*HEADER\s*============================================================ -->\s*<header class="header" id="site-header">\s*<div class="container">\s*<div class="header-inner">\s*(<!-- Logo -->\s*)?<a href="index\.html" class="logo">[\s\S]*?<\/a>\s*(<!-- Desktop Navigation -->)?/i;

  const match = content.match(regex);
  if (match) {
    const topBarContent = match[1];
    
    const newStructure = `<!-- ============================================================
     HEADER OVERLAY WRAPPER
     ============================================================ -->
<div class="header-overlay-wrapper" id="site-header-wrapper">
  <!-- LOGO COL -->
  <div class="header-logo-col">
    <a href="index.html" class="logo">
      <div class="logo-icon"><i class="fa-solid fa-helmet-safety"></i></div>
      <span class="logo-text">بناكسو</span>
    </a>
  </div>
  
  <!-- BARS COL -->
  <div class="header-bars-col">
    <!-- TOP INFO BAR -->
    <div class="top-bar">
      \${topBarContent.trim()}
    </div>

    <!-- HEADER -->
    <header class="header" id="site-header">
      <div class="header-inner">
        <!-- Desktop Navigation -->`;

    content = content.replace(regex, newStructure);

    // Also need to close the wrappers at the end of the header
    // The previous end was:
    //       </div>
    //     </div>
    //   </div>
    //   <!-- Mobile Nav -->
    //   <nav class="mobile-nav" id="mobile-nav">
    //     ...
    //   </nav>
    // </header>
    
    // In our new structure, the closing is:
    //       </div>
    //     </header>
    //   </div>
    // </div>
    // <!-- Mobile Nav -->
    // <nav class="mobile-nav" id="mobile-nav">

    const endRegex = /<\/div>\s*<\/div>\s*<\/div>\s*<!-- Mobile Nav -->\s*<nav class="mobile-nav" id="mobile-nav">/g;
    content = content.replace(endRegex, `  </div>\n    </header>\n  </div>\n</div>\n  <!-- Mobile Nav -->\n  <nav class="mobile-nav" id="mobile-nav">`);
    
    // Need to also strip `</header>` from after mobile-nav, because mobile-nav is now outside `<header>`.
    // Wait, the original mobile-nav was INSIDE `<header>`.
    // So `</nav>\n</header>` becomes `</nav>`
    const finalCloseRegex = /<\/nav>\s*<\/header>/g;
    content = content.replace(finalCloseRegex, `</nav>`);

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated \${file}`);
  } else {
    console.log(`Could not find match in \${file}`);
  }
}
