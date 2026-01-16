# Open Roles Page

A pixel-perfect, fully responsive HTML/CSS page for displaying open job positions, built to match Figma design specifications.

## Features

- **Responsive Design**: Optimized for desktop (1440px), tablet (768px-1023px), and mobile (<768px)
- **Functional Filtering**: Real-time filtering by team, location, and search query
- **Accessibility**: WCAG 2.1 compliant with proper ARIA labels, focus states, and keyboard navigation
- **Performance**: Lightweight vanilla JavaScript, no framework dependencies
- **Cross-Browser**: Tested on Chrome, Firefox, and Safari

## File Structure

```
Open-roles-page/
├── index.html          # Main HTML structure
├── styles.css          # All styling including responsive breakpoints
├── script.js           # Job filtering functionality
├── assets/             # SVG icons and images (if needed)
└── README.md           # This file
```

## Quick Start

### Local Development

1. **Using Python HTTP Server** (Recommended):
   ```bash
   cd Open-roles-page
   python3 -m http.server 8080
   ```
   Then open `http://localhost:8080` in your browser

2. **Using Node.js HTTP Server**:
   ```bash
   npx http-server -p 8080
   ```

3. **Direct File Opening**:
   Simply open `index.html` in your web browser

## Design Specifications

### Typography
- **Title**: Super Sans VF, 72px, weight 480, -1.98px letter-spacing
- **Department Headers**: Super Sans VF, 28px, weight 480, -0.63px letter-spacing
- **Job Titles**: Super Sans VF, 22px, weight 540
- **Labels**: Inter, 18px, weight 500
- **Job Numbers**: Super Sans Mono VF, 13px, weight 480

### Colors
- Background: `#FCFAF7`
- Section Headers: `#F7F5F2`
- Dark Sections: `#421D24`
- Primary Text: `#241013`
- Secondary Text: `#292827`
- Tertiary Text: `#73716D`
- Borders: `#DEDBD5`, `#8D8A86`
- CTA Purple: `#714CB6`

### Breakpoints
- **Desktop**: 1440px (default)
- **Tablet**: 768px - 1023px
- **Mobile**: < 768px

## Functionality

### Filter System
The page includes three filter inputs that work together:

1. **Team Filter**: Dropdown to filter by department (Engineering, Marketing, Product, Design)
2. **Location Filter**: Dropdown to filter by job location (auto-populated from job data)
3. **Search Filter**: Real-time text search across job titles (300ms debounce)

### Features
- Dynamic department count updates
- Auto-hide empty departments when filtered
- Job re-numbering within filtered departments
- "No results" message when no jobs match criteria
- Smooth hover states and transitions
- Keyboard-accessible with proper focus indicators

## Accessibility Features

- Semantic HTML5 structure
- ARIA labels on all interactive elements
- Focus-visible states for keyboard navigation
- Proper heading hierarchy (h1 → h2 → h3)
- Color contrast meets WCAG AA standards
- Screen reader friendly with `aria-live` regions

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Customization

### Adding New Jobs
Edit `index.html` and add job items with this structure:

```html
<article class="job-item" 
         data-title="Job Title" 
         data-location="Location" 
         data-department="department" 
         role="article" 
         tabindex="0">
    <div class="job-content">
        <div class="job-title-section">
            <span class="job-number" aria-hidden="true">[01]</span>
            <h3 class="job-title">Job Title</h3>
        </div>
        <div class="job-location-section">
            <span class="job-location">Location</span>
            <svg class="job-arrow" width="18" height="24" viewBox="0 0 18 24" fill="none" aria-hidden="true">
                <path d="M6 6L12 12L6 18" stroke="#292827" stroke-width="2"/>
            </svg>
        </div>
    </div>
</article>
```

### Modifying Colors
Update CSS variables in `styles.css`:

```css
:root {
    --color-bg-main: #FCFAF7;
    --color-cta-purple: #714CB6;
    /* ... other colors */
}
```

## Performance

- **Total Size**: ~50KB (uncompressed)
- **Load Time**: < 500ms on 3G
- **No Dependencies**: Pure HTML/CSS/JS
- **SEO Friendly**: Semantic markup with proper meta tags

## Credits

Design based on Superhuman Careers Figma file
Developed as a pixel-perfect implementation

## License

All rights reserved.
