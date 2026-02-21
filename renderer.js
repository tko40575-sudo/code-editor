const htmlCode = document.getElementById('html-code');
const cssCode = document.getElementById('css-code');
const jsCode = document.getElementById('js-code');
const previewFrame = document.getElementById('preview-frame');
const saveBtn = document.getElementById('save-btn');
const formatBtn = document.getElementById('format-btn');
const minifyBtn = document.getElementById('minify-btn');
const resetBtn = document.getElementById('reset-btn');
const homeBtn = document.getElementById('home-btn');
const saveTemplateBtn = document.getElementById('save-template-btn');
const shareBtn = document.getElementById('share-btn');
const toggleViewBtn = document.getElementById('toggle-view-btn');
const startBtn = document.getElementById('start-btn');
const homePage = document.getElementById('home-page');
const editorPage = document.getElementById('editor-page');
const templateBtn = document.getElementById('template-btn');
const templatesModal = document.getElementById('templates-modal');
const closeTemplatesBtn = document.getElementById('close-templates-btn');
const templateGrid = document.getElementById('template-grid');
const templateSearch = document.getElementById('template-search');
const categoryBtns = document.querySelectorAll('.category-btn');
const saveTemplateModal = document.getElementById('save-template-modal');
const saveTemplateNameInput = document.getElementById('save-template-name');
const saveTemplateCategory = document.getElementById('save-template-category');
const saveTemplateConfirmBtn = document.getElementById('save-template-confirm-btn');
const closeSaveTemplateBtn = document.getElementById('close-save-template-btn');

// Default content (Wavy Button)
const defaultHTML = `<button class="button">
  <span class="button-content">Wavy Button</span>
</button>`;

const defaultCSS = `.button {
  position: relative;
  display: inline-block;
  padding: 16px 32px;
  border-radius: 14px;
  overflow: hidden;
  z-index: 1;
  border: 1px solid rgb(221, 218, 218);
  background: white;
  font-weight: bold;
  font-size: 16px;
  color: #1993e4;
  transition: all 1.2s linear;
  cursor: pointer;
}

.button::after {
  content: "";
  position: absolute;
  background: linear-gradient(to right, #1993e4, #1993e456);
  border-radius: 30%;
  height: 96px;
  width: 96px;
  animation: spin infinite linear 1.8s;
  animation-delay: 0;
  bottom: -38px;
  right: -112px;
  transition: all 1.2s linear;
  z-index: 0;
}

.button:hover {
  color: #fff;
  transition-duration: 1.2s;
}

.button:hover::after {
  right: -60px;
  bottom: -92px;
  width: 256px;
  height: 256px;
}

.button > .button-content {
  position: relative;
  z-index: 2;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}`;

// Template Data
const templates = {
    'btn-wavy': {
        name: 'Wavy Button',
        category: 'Buttons',
        html: defaultHTML,
        css: defaultCSS,
        js: ''
    },
    'form-neon': {
        name: 'Neon Login',
        category: 'Forms',
        html: `<div class="login-box">
  <h2>Login</h2>
  <form>
    <div class="user-box">
      <input type="text" name="" required="">
      <label>Username</label>
    </div>
    <div class="user-box">
      <input type="password" name="" required="">
      <label>Password</label>
    </div>
    <a href="#">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      Submit
    </a>
  </form>
</div>`,
        css: `html { height: 100%; }
body { margin:0; padding:0; font-family: sans-serif; background: linear-gradient(#141e30, #243b55); }
.login-box { position: absolute; top: 50%; left: 50%; width: 400px; padding: 40px; transform: translate(-50%, -50%); background: rgba(0,0,0,.5); box-sizing: border-box; box-shadow: 0 15px 25px rgba(0,0,0,.6); border-radius: 10px; }
.login-box h2 { margin: 0 0 30px; padding: 0; color: #fff; text-align: center; }
.login-box .user-box { position: relative; }
.login-box .user-box input { width: 100%; padding: 10px 0; font-size: 16px; color: #fff; margin-bottom: 30px; border: none; border-bottom: 1px solid #fff; outline: none; background: transparent; }
.login-box .user-box label { position: absolute; top:0; left: 0; padding: 10px 0; font-size: 16px; color: #fff; pointer-events: none; transition: .5s; }
.login-box .user-box input:focus ~ label, .login-box .user-box input:valid ~ label { top: -20px; left: 0; color: #03e9f4; font-size: 12px; }
.login-box form a { position: relative; display: inline-block; padding: 10px 20px; color: #03e9f4; font-size: 16px; text-decoration: none; text-transform: uppercase; overflow: hidden; transition: .5s; margin-top: 40px; letter-spacing: 4px; }
.login-box a:hover { background: #03e9f4; color: #fff; border-radius: 5px; box-shadow: 0 0 5px #03e9f4, 0 0 25px #03e9f4, 0 0 50px #03e9f4, 0 0 100px #03e9f4; }
.login-box a span { position: absolute; display: block; }
.login-box a span:nth-child(1) { top: 0; left: -100%; width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #03e9f4); animation: btn-anim1 1s linear infinite; }
@keyframes btn-anim1 { 0% { left: -100%; } 50%,100% { left: 100%; } }`,
        js: ''
    },
    'card-glass': {
        name: 'Glass Card',
        category: 'Cards',
        html: `<div class="card">
  <div class="content">
    <h2>01</h2>
    <h3>Glass Card</h3>
    <p>This is a modern glassmorphism card effect using CSS backdrop-filter.</p>
    <a href="#">Read More</a>
  </div>
</div>`,
        css: `body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #161623; }
body::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(#f00, #f0f); clip-path: circle(30% at right 70%); }
body::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(#2196f3, #e91e63); clip-path: circle(20% at 10% 10%); }
.card { position: relative; width: 280px; height: 400px; margin: 30px; box-shadow: 20px 20px 50px rgba(0,0,0,0.5); border-radius: 15px; background: rgba(255,255,255,0.1); overflow: hidden; display: flex; justify-content: center; align-items: center; border-top: 1px solid rgba(255,255,255,0.5); border-left: 1px solid rgba(255,255,255,0.5); backdrop-filter: blur(5px); }
.card .content { padding: 20px; text-align: center; transform: translateY(100px); opacity: 0; transition: 0.5s; }
.card:hover .content { transform: translateY(0px); opacity: 1; }
.card .content h2 { position: absolute; top: -80px; right: 30px; font-size: 8em; color: rgba(255,255,255,0.05); pointer-events: none; }
.card .content h3 { font-size: 1.8em; color: #fff; z-index: 1; }
.card .content p { font-size: 1em; color: #fff; font-weight: 300; }
.card .content a { position: relative; display: inline-block; padding: 8px 20px; margin-top: 15px; background: #fff; color: #000; border-radius: 20px; text-decoration: none; font-weight: 500; box-shadow: 0 5px 15px rgba(0,0,0,0.2); }`,
        js: `// Hover over the card to see the effect!`
    },
    'loader-gradient': {
        name: 'Gradient Loader',
        category: 'Loaders',
        html: `<div class="loader"></div>`,
        css: `.loader { width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(45deg, transparent, transparent 40%, #e5f403); animation: animate 2s linear infinite; }
.loader:before { content: ''; position: absolute; top: 6px; left: 6px; right: 6px; bottom: 6px; background: #000; border-radius: 50%; z-index: 1000; }
.loader:after { content: ''; position: absolute; top: 0px; left: 0px; right: 0px; bottom: 0px; background: linear-gradient(45deg, transparent, transparent 40%, #e5f403); border-radius: 50%; z-index: 1; filter: blur(30px); }
@keyframes animate { 0% { transform: rotate(0deg); filter: hue-rotate(0deg); } 100% { transform: rotate(360deg); filter: hue-rotate(360deg); } }
body { background: #000; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }`,
        js: ''
    },
    'btn-cyber': {
        name: 'Cyberpunk Button',
        category: 'Buttons',
        html: `<button class="cybr-btn">
  Cyberpunk<span aria-hidden>_</span>
  <span aria-hidden class="cybr-btn__glitch">Cyberpunk_</span>
  <span aria-hidden class="cybr-btn__tag">R25</span>
</button>`,
        css: `.cybr-btn { --primary: hsl(var(--primary-hue), 85%, calc(var(--primary-lightness, 50) * 1%)); --shadow-primary: hsl(var(--shadow-primary-hue), 90%, 50%); --primary-hue: 0; --primary-lightness: 50; --color: hsl(0, 0%, 100%); --font-size: 26px; --label-size: 9px; --shadow-primary-hue: 180; --label-y: 0; --label-x: 0; --clip: polygon(0 0, 100% 0, 100% 100%, 95% 100%, 95% 90%, 85% 90%, 85% 100%, 8% 100%, 0 70%); border: 0; color: var(--color); cursor: pointer; background: transparent; text-transform: uppercase; font-size: var(--font-size); outline: transparent; letter-spacing: 2px; position: relative; font-weight: 700; padding: 15px 30px; clip-path: var(--clip); }
.cybr-btn:after { content: ' '; position: absolute; top: 0; left: 0; right: 0; bottom: 0; clip-path: var(--clip); z-index: -1; background-color: var(--primary); }
.cybr-btn__glitch { position: absolute; top: calc(var(--border) * -1); left: calc(var(--border) * -1); right: calc(var(--border) * -1); bottom: calc(var(--border) * -1); background: var(--shadow-primary); text-shadow: 2px 2px var(--shadow-secondary), -2px -2px var(--shadow-secondary); clip-path: var(--clip); animation: glitch 2s infinite; display: none; }
.cybr-btn:hover .cybr-btn__glitch { display: block; }
.cybr-btn__tag { position: absolute; padding: 1px 4px; letter-spacing: 1px; line-height: 1; bottom: -5%; right: 5%; font-size: var(--label-size); color: hsl(0, 0%, 0%); background: var(--primary); }`,
        js: ''
    },
    'form-search': {
        name: 'Animated Search',
        category: 'Forms',
        html: `<div class="search-box">
  <input type="text" placeholder="Type to search...">
  <div class="search-icon"></div>
</div>`,
        css: `.search-box { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); background: #2f3640; height: 40px; border-radius: 40px; padding: 10px; }
.search-box:hover > .search-txt { width: 240px; padding: 0 6px; }
.search-box:hover > .search-btn { background: white; }
.search-btn { color: #e84118; float: right; width: 40px; height: 40px; border-radius: 50%; background: #2f3640; display: flex; justify-content: center; align-items: center; transition: 0.4s; }
.search-txt { border: none; background: none; outline: none; float: left; padding: 0; color: white; font-size: 16px; transition: 0.4s; line-height: 40px; width: 0px; }`,
        js: ''
    },
    'profile-card': {
        name: 'Profile Card',
        category: 'Cards',
        html: `<div class="card-container"><div class="upper-container"><div class="image-container"><img src="https://via.placeholder.com/100" /></div></div><div class="lower-container"><div><h3>User Name</h3><h4>Front-end Developer</h4></div><div><p>User biography goes here. Short description.</p></div><div><a href="#" class="btn">View Profile</a></div></div></div>`,
        css: `.card-container { width: 300px; height: 400px; background: #FFF; border-radius: 6px; box-shadow: 0px 1px 10px 1px #000; overflow: hidden; display: inline-block; } .upper-container { height: 100px; background: #7F00FF; } .image-container { background: white; width: 80px; height: 80px; border-radius: 50%; padding: 5px; transform: translate(100px,100px); } .image-container img { width: 80px; height: 80px; border-radius: 50%; } .lower-container { height: 280px; background: #FFF; padding: 20px; padding-top: 40px; text-align: center; } .lower-container h3, h4 { box-sizing: border-box; line-height: .6; font-weight: lighter; } .lower-container h4 { color: #7F00FF; opacity: .6; font-weight: bold; } .lower-container .btn { padding: 12px 20px; background: #7F00FF; border: none; color: white; border-radius: 30px; font-size: 12px; text-decoration: none; font-weight: bold; transition: all .3s ease-in; } .lower-container .btn:hover { background: transparent; color: #7F00FF; border: 2px solid #7F00FF; }`,
        js: ''
    }
};

// Load custom templates from local storage
const storedTemplates = localStorage.getItem('customTemplates');
if (storedTemplates) {
    Object.assign(templates, JSON.parse(storedTemplates));
}

// Initialize empty
htmlCode.value = "";
cssCode.value = "";
jsCode.value = "";

function updatePreview() {
    const html = htmlCode.value;
    const css = `<style>${cssCode.value}</style>`;
    const js = `<script>${jsCode.value}<\/script>`;
    
    const source = `<!DOCTYPE html><html><head>${css}</head><body>${html}${js}</body></html>`;
    previewFrame.srcdoc = source;
}

htmlCode.addEventListener('input', updatePreview);
cssCode.addEventListener('input', updatePreview);
jsCode.addEventListener('input', updatePreview);

// Initial load
updatePreview();

// Sound Effect
function playClickSound() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 0.1);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1);
}

// Save functionality
saveBtn.addEventListener('click', async () => {
    playClickSound();
    const html = htmlCode.value;
    const css = `<style>${cssCode.value}</style>`;
    const js = `<script>${jsCode.value}<\/script>`;
    
    const source = `<!DOCTYPE html><html><head>${css}</head><body>${html}${js}</body></html>`;
    await window.api.saveFile(source);
});

// Reset functionality
resetBtn.addEventListener('click', () => {
    playClickSound();
    if (confirm('Are you sure you want to clear all code? This cannot be undone.')) {
        htmlCode.value = '';
        cssCode.value = '';
        jsCode.value = '';
        updatePreview();
    }
});

// Home Button functionality
homeBtn.addEventListener('click', () => {
    playClickSound();
    editorPage.style.display = 'none';
    homePage.style.display = 'flex';
    homePage.classList.remove('page-exit');
});

// Toggle View Functionality
toggleViewBtn.addEventListener('click', () => {
    playClickSound();
    editorPage.classList.toggle('editor-collapsed');
});

// Save Template Functionality
saveTemplateBtn.addEventListener('click', () => {
    playClickSound();
    saveTemplateModal.classList.remove('hidden');
    saveTemplateNameInput.value = '';
    saveTemplateNameInput.focus();
    saveTemplateCategory.value = 'Custom'; // Default to Custom
});

closeSaveTemplateBtn.addEventListener('click', () => {
    playClickSound();
    saveTemplateModal.classList.add('hidden');
});

saveTemplateConfirmBtn.addEventListener('click', () => {
    playClickSound();
    const name = saveTemplateNameInput.value.trim();
    const category = saveTemplateCategory.value;
    if (name) {
        const id = 'custom-' + Date.now();
        const newTemplate = {
            name: name,
            category: category,
            html: htmlCode.value,
            css: cssCode.value,
            js: jsCode.value
        };
        
        // Add to templates object
        templates[id] = newTemplate;
        
        // Save to local storage
        const stored = localStorage.getItem('customTemplates');
        let custom = stored ? JSON.parse(stored) : {};
        custom[id] = newTemplate;
        localStorage.setItem('customTemplates', JSON.stringify(custom));
        
        saveTemplateModal.classList.add('hidden');
        alert('Template saved successfully!');
    }
});

// Share functionality
shareBtn.addEventListener('click', () => {
    playClickSound();
    const state = {
        html: htmlCode.value,
        css: cssCode.value,
        js: jsCode.value
    };
    // Encode state to Base64 (handling UTF-8)
    const encoded = btoa(encodeURIComponent(JSON.stringify(state)));
    const link = `https://my-editor-demo.com/share#${encoded}`;
    
    navigator.clipboard.writeText(link).then(() => {
        alert('Shareable link copied to clipboard!');
    });
});

// Format Code functionality
formatBtn.addEventListener('click', () => {
    playClickSound();
    try {
        if (window.prettier && window.prettierPlugins) {
            htmlCode.value = prettier.format(htmlCode.value, { parser: "html", plugins: prettierPlugins });
            cssCode.value = prettier.format(cssCode.value, { parser: "css", plugins: prettierPlugins });
            jsCode.value = prettier.format(jsCode.value, { parser: "babel", plugins: prettierPlugins });
            updatePreview();
        }
    } catch (e) {
        console.error(e);
        alert('Formatting failed. Please check your code for syntax errors.');
    }
});

// Minify CSS functionality
minifyBtn.addEventListener('click', () => {
    playClickSound();
    const css = cssCode.value;
    // Basic CSS Minification Regex
    const minified = css
        .replace(/\/\*[\s\S]*?\*\//g, "") // Remove comments
        .replace(/\s+/g, " ") // Collapse whitespace
        .replace(/\s*([{}:;,])\s*/g, "$1") // Remove space around delimiters
        .replace(/;}/g, "}") // Remove last semicolon
        .trim();
    cssCode.value = minified;
    updatePreview();
});

// Typing Animation Logic
const text = "Elite code editor";
let index = 0;
let isDeleting = false;
const speed = 100;
const delayBeforeDeleting = 3000;
const delayBeforeTypingAgain = 500;

function typeText() {
  const typingTextElement = document.getElementById("typing-text");
  if (!typingTextElement) return;

  if (isDeleting) {
    typingTextElement.innerHTML = text.substring(0, index);
    index--;
    if (index < 0) {
      isDeleting = false;
      setTimeout(typeText, delayBeforeTypingAgain);
    } else {
      setTimeout(typeText, speed / 2);
    }
  } else {
    typingTextElement.innerHTML = text.substring(0, index);
    index++;
    if (index > text.length) {
      isDeleting = true;
      setTimeout(typeText, delayBeforeDeleting);
    } else {
      setTimeout(typeText, speed);
    }
  }
}

// Start typing animation
setTimeout(typeText, delayBeforeTypingAgain);

// Navigation: Home -> Editor
startBtn.addEventListener('click', () => {
    playClickSound();
    // Ensure editor is empty when starting fresh
    htmlCode.value = "";
    cssCode.value = "";
    jsCode.value = "";
    updatePreview();
    
    homePage.classList.add('page-exit');
    setTimeout(() => {
        homePage.style.display = 'none';
        editorPage.style.display = 'flex';
        editorPage.classList.add('editor-enter');
    }, 800);
});

// Template System
templateBtn.addEventListener('click', () => {
    playClickSound();
    templatesModal.classList.remove('hidden');
});

function renderTemplates(filterCategory = 'all', searchTerm = '') {
    templateGrid.innerHTML = '';
    Object.keys(templates).forEach(key => {
        const t = templates[key];
        const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
        const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase());

        if (matchesCategory && matchesSearch) {
            const card = document.createElement('div');
            card.className = 'template-card';
            card.appendChild(document.createTextNode(t.name));

            if (key.startsWith('custom-')) {
                card.style.position = 'relative';
                const deleteBtn = document.createElement('button');
                deleteBtn.innerHTML = '&times;';
                deleteBtn.style.cssText = 'position: absolute; top: 2px; right: 8px; background: transparent; border: none; color: #ef4444; font-size: 20px; cursor: pointer; padding: 0; line-height: 1;';
                
                deleteBtn.onclick = (e) => {
                    e.stopPropagation();
                    playClickSound();
                    if (confirm(`Delete template "${t.name}"?`)) {
                        delete templates[key];
                        const stored = localStorage.getItem('customTemplates');
                        if (stored) {
                            const custom = JSON.parse(stored);
                            delete custom[key];
                            localStorage.setItem('customTemplates', JSON.stringify(custom));
                        }
                        renderTemplates(filterCategory, searchTerm);
                    }
                };
                card.appendChild(deleteBtn);
            }

            card.onclick = () => {
                playClickSound();
                htmlCode.value = t.html;
                cssCode.value = t.css;
                jsCode.value = t.js;
                updatePreview();
                templatesModal.classList.add('hidden');
                
                // Go to editor
                homePage.classList.add('page-exit');
                setTimeout(() => {
                    homePage.style.display = 'none';
                    editorPage.style.display = 'flex';
                    editorPage.classList.add('editor-enter');
                }, 800);
            };
            templateGrid.appendChild(card);
        }
    });
}

// Initial render
renderTemplates();

// Search & Filter Listeners
templateSearch.addEventListener('input', (e) => {
    const activeCategory = document.querySelector('.category-btn.active').dataset.category;
    renderTemplates(activeCategory, e.target.value);
});

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTemplates(btn.dataset.category, templateSearch.value);
    });
});

closeTemplatesBtn.addEventListener('click', () => {
    playClickSound();
    templatesModal.classList.add('hidden');
});

// Particle System
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = 'rgba(110, 142, 251, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    const numberOfParticles = (canvas.width * canvas.height) / 9000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    if (homePage.style.display === 'none') return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(110, 142, 251, ${1 - distance/100})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

initParticles();
animateParticles();

// Auto-completion & Indentation Logic
const voidTags = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'];
let currentSuggestion = '';
let activeTooltip = null;

function showTooltip(box, text) {
    const tooltip = box.querySelector('.suggestion-tooltip');
    if (tooltip) {
        tooltip.textContent = `Tab: ${text}`;
        tooltip.classList.remove('hidden');
        activeTooltip = tooltip;
    }
}

function hideTooltip() {
    if (activeTooltip) {
        activeTooltip.classList.add('hidden');
        activeTooltip = null;
    }
    currentSuggestion = '';
}

function insertAtCursor(textarea, text) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const val = textarea.value;
    textarea.value = val.substring(0, start) + text + val.substring(end);
    textarea.selectionStart = textarea.selectionEnd = start + text.length;
    updatePreview(); // Manually trigger update
}

function setupEditor(textarea) {
    const box = textarea.parentElement;
    
    textarea.addEventListener('input', (e) => {
        if (e.data === '>') {
            const val = textarea.value;
            const cursorPos = textarea.selectionStart;
            const lastSegment = val.substring(0, cursorPos);
            const match = lastSegment.match(/<([a-zA-Z0-9]+)>$/);
            
            if (match) {
                const tagName = match[1];
                if (!voidTags.includes(tagName.toLowerCase())) {
                    currentSuggestion = `</${tagName}>`;
                    showTooltip(box, currentSuggestion);
                }
            }
        }
    });

    textarea.addEventListener('keydown', (e) => {
        const pairs = { '(': ')', '{': '}', '[': ']', '"': '"', "'": "'" };
        
        if (e.key === 'Tab') {
            e.preventDefault();
            if (currentSuggestion && activeTooltip && !activeTooltip.classList.contains('hidden')) {
                insertAtCursor(textarea, currentSuggestion);
                hideTooltip();
            } else {
                insertAtCursor(textarea, '  '); // 2 spaces indentation
            }
        } else if (pairs[e.key]) {
            e.preventDefault();
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const val = textarea.value;
            textarea.value = val.substring(0, start) + e.key + pairs[e.key] + val.substring(end);
            textarea.selectionStart = textarea.selectionEnd = start + 1;
            updatePreview();
        } else if (e.key !== 'Shift' && e.key !== 'Control' && e.key !== 'Alt') {
            hideTooltip();
        }
    });
    
    textarea.addEventListener('blur', hideTooltip);
    textarea.addEventListener('click', hideTooltip);
}

setupEditor(htmlCode);
setupEditor(cssCode);
setupEditor(jsCode);