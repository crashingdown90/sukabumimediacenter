const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components/slides');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.module.css'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Skip if already has media query
  if (content.includes('@media (max-width: 768px)')) return;

  const mediaQuery = `

/* Responsive Mobile Layout */
@media (max-width: 768px) {
  .slideContainer {
    padding: 0 1rem;
    justify-content: flex-start;
    padding-top: 2rem;
    overflow-y: auto;
    height: auto;
    min-height: 100%;
  }

  .title {
    font-size: 2rem !important;
    line-height: 1.2;
  }

  .subtitle {
    font-size: 0.9rem !important;
  }

  .header {
    margin-bottom: 2rem !important;
  }

  .cardsGrid, .contentGrid, .statsGrid, .stagesContainer, .phasesGrid {
    grid-template-columns: 1fr !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 1rem !important;
  }

  .card, .glassCard, .stageCard {
    padding: 1.5rem !important;
    width: 100% !important;
  }
  
  .timelineLine {
    display: none !important;
  }
  
  .arrowIcon {
    transform: rotate(90deg);
    margin: 1rem auto !important;
  }
  
  .metricValue, .percentTextGreen, .percentTextBlue, .percentTextYellow, .percentTextPurple {
    font-size: 2.5rem !important;
  }
}
`;
  
  fs.writeFileSync(filePath, content + mediaQuery);
});

console.log('Appended media queries to ' + files.length + ' files.');
