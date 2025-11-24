# Heritage Foods - Single Page Landing

A beautiful, vintage-themed single-page landing website for Heritage Foods, showcasing culinary heritage, traditional recipes, and ingredient sourcing stories. This elegant website features a warm color palette, smooth animations, and a responsive design that works seamlessly across all devices.

## 🎯 Project Overview

Heritage Foods is a single-page landing website designed to celebrate and preserve culinary traditions. The website features a classic, elegant design with a vintage aesthetic that reflects the timeless nature of traditional cooking. It includes sections for recipe stories, ingredient sourcing information, and the company's mission, all presented with smooth animations and interactive elements.

The design emphasizes heritage, tradition, and quality through its warm color scheme (vintage cream, heritage brown, tomato red, and basil green) and serif typography that evokes a sense of timeless elegance.

## ✨ Features

- **Responsive Design**: Fully responsive layout that adapts beautifully to desktop, tablet, and mobile devices
- **Smooth Animations**: Scroll-triggered animations for timeline items and ingredient cards
- **Interactive Elements**: 
  - Expandable ingredient stories with toggle functionality
  - Smooth scrolling navigation
  - Hover effects on cards and buttons
- **Vintage Aesthetic**: Classic design with warm, earthy color palette
- **Timeline Visualization**: Visual recipe timeline showcasing heritage recipes from different eras
- **Modern Navigation**: Bootstrap-powered responsive navigation menu
- **Hero Section**: Engaging hero section with call-to-action button
- **Icon Integration**: Bootstrap Icons for visual elements
- **Accessibility**: Semantic HTML structure and proper ARIA considerations

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Custom styling with CSS variables, flexbox, and animations
- **JavaScript (ES6+)**: Interactive functionality and scroll animations
- **Bootstrap 5.3.2**: Responsive grid system and components
- **Bootstrap Icons 1.11.1**: Icon library for visual elements
- **Intersection Observer API**: For scroll-triggered animations
- **Modern CSS Features**: CSS Variables, Flexbox, CSS Transitions

## 📁 Project Structure

```
Heritage Foods/
│
├── index.html          # Main HTML file with all page content
├── styles.css          # Custom CSS styles and animations
├── script.js           # JavaScript for interactivity and animations
├── favicon.svg         # Website favicon
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Contains the complete HTML structure including:
  - Top bar with tagline
  - Header with brand logo and information
  - Navigation menu
  - Hero section
  - Recipe timeline section
  - Ingredient stories section
  - About/Mission section
  - Footer with copyright

- **styles.css**: Custom stylesheet featuring:
  - CSS custom properties (variables) for color palette
  - Responsive design breakpoints
  - Animation and transition effects
  - Component-specific styling

- **script.js**: JavaScript functionality including:
  - Scroll-triggered animations using Intersection Observer
  - Interactive story toggle buttons
  - Smooth scrolling navigation
  - Card animation sequences

## 🚀 Setup Instructions

### Prerequisites

No special prerequisites are required. The project uses CDN links for all external dependencies (Bootstrap and Bootstrap Icons), so no package manager or build tools are needed.

### Installation

1. **Clone or Download** the project files to your local machine

2. **Open the Project**: Navigate to the project directory

3. **View the Website**: 
   - Simply open `index.html` in your web browser
   - Or use a local development server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```
   - Then visit `http://localhost:8000` in your browser

4. **No Build Process Required**: This is a static website with no compilation or build steps needed

### Customization

To customize the website:

1. **Colors**: Edit the CSS variables in `styles.css`:
   ```css
   :root {
       --vintage-cream: #F5F5DC;
       --heritage-brown: #3E2723;
       --tomato: #F44336;
       --basil: #4CAF50;
       --cream-dark: #E8E8D8;
   }
   ```

2. **Content**: Edit the HTML content directly in `index.html`

3. **Styling**: Modify `styles.css` to change the visual appearance

4. **Functionality**: Update `script.js` to add or modify interactive features

## 📖 Intended Use

This project is designed for:

- **Demo Purposes**: Showcase the design and functionality of a heritage food brand website
- **Learning**: Study modern web development techniques including:
  - Responsive design principles
  - CSS animations and transitions
  - JavaScript Intersection Observer API
  - Bootstrap framework integration
- **Portfolio**: Use as a portfolio piece demonstrating front-end development skills
- **Template Base**: Serve as a starting point for similar heritage or food-related websites
- **Personal Projects**: Adapt for personal or small business use (with appropriate licensing)

**Note**: For production use, commercial deployment, or advanced customizations, please refer to the license section below.

## 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://rivertheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

---

**Developed by [RiverTheme](https://rivertheme.com/)**