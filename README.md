# Personal Portfolio Website

A modern, responsive personal portfolio website built with pure HTML, CSS, and JavaScript. Features a clean design, smooth animations, and full mobile responsiveness.

## 🚀 Features

- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop devices
- **Modern Design**: Clean, professional layout with subtle animations
- **Interactive Elements**: Smooth scrolling, hover effects, and form validation
- **Performance Optimized**: Fast loading with optimized assets
- **Accessibility Compliant**: Semantic HTML and proper ARIA labels
- **Cross-Browser Compatible**: Works on all modern browsers

## 📁 Project Structure

```
portfolio-website/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # Main stylesheet with all styles
├── js/
│   └── main.js             # JavaScript functionality
├── images/
│   ├── profile.jpg         # Your profile photo
│   └── projects/           # Project screenshots
│       ├── project1.jpg
│       ├── project2.jpg
│       └── project3.jpg
├── assets/
│   └── resume.pdf          # Your resume file
└── README.md               # This file
```

## 🚀 Quick Start - View Your Portfolio

### Method 1: Double-Click (Easiest)
1. **Navigate to your project folder** in File Explorer
2. **Double-click on `index.html`** - it opens in your default browser
3. **Or double-click `open-portfolio.bat`** for automatic opening

### Method 2: Right-Click Menu
1. **Right-click on `index.html`**
2. **Select "Open with"** → Choose your preferred browser (Chrome, Firefox, Edge, etc.)

### Method 3: Drag and Drop
1. **Open your web browser**
2. **Drag the `index.html` file** into the browser window
3. **Drop it** - the website will load immediately

## ✨ New Features Added

### 🌓 Dark/Light Theme Toggle
- **Location**: Top navigation bar (sun/moon toggle button)
- **Features**: 
  - Smooth transitions between themes
  - Remembers your preference
  - Beautiful rotating icons
  - Works across all sections

### 🎭 Animated Floating Profile Image
- **Realistic floating animation** with gentle up/down movement
- **Glowing background** that pulses with the theme colors
- **Floating particles** that move around the image
- **Rotating rings and dots** for extra visual appeal
- **Enhanced hover effects** that speed up all animations
- **Fully responsive** - adapts to mobile devices

## 🛠️ Setup Instructions

1. **Clone or Download** this repository to your local machine

2. **Replace Placeholder Content**:
   - Update personal information in `index.html`
   - Replace placeholder images with your actual photos
   - Add your resume PDF to the `assets` folder
   - Update project information and links

3. **Customize Styling** (optional):
   - Modify CSS custom properties in `styles.css` for colors and fonts
   - Adjust spacing and layout as needed

4. **Test Locally**:
   - Open `index.html` in your web browser
   - Test all functionality and responsiveness

5. **Deploy**:
   - Upload files to your web hosting service
   - Or use GitHub Pages, Netlify, or Vercel for free hosting

## 🎨 Customization Guide

### Colors
Update the CSS custom properties in `styles.css`:
```css
:root {
  --primary-color: #2563eb;    /* Main brand color */
  --accent-color: #f59e0b;     /* Accent color */
  --text-primary: #1e293b;     /* Main text color */
  /* ... more color variables */
}
```

### Content
Edit the following sections in `index.html`:
- **Hero Section**: Your name and tagline
- **About Section**: Personal description and details
- **Skills Section**: Your technical skills and proficiency levels
- **Experience Section**: Work experience, internships, education
- **Projects Section**: Your portfolio projects with links
- **Contact Section**: Your contact information
- **Footer**: Social media links and copyright

### Images
Replace these placeholder files:
- `images/profile.jpg` - Your professional headshot (500x500px recommended)
- `images/projects/project1.jpg` - Project screenshots (600x400px recommended)
- `assets/resume.pdf` - Your resume file

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px (single column layout)
- **Tablet**: 768px - 1023px (adaptive layout)
- **Desktop**: 1024px+ (multi-column layout)

## ⚡ Performance Features

- **Optimized CSS**: Modern techniques with CSS Grid and Flexbox
- **Efficient JavaScript**: Throttled scroll events and intersection observers
- **Font Loading**: Preconnected Google Fonts for faster loading
- **Image Optimization**: Proper sizing and compression recommendations

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Contact Form

The contact form includes:
- Real-time validation
- Error messaging
- Success feedback
- Accessibility features

**Note**: The form currently shows a success message without actually sending emails. To make it functional, you'll need to:
1. Set up a backend service (Node.js, PHP, etc.)
2. Or use a service like Formspree, Netlify Forms, or EmailJS
3. Update the form submission logic in `main.js`

## 🚀 Deployment Options

### GitHub Pages (Free)
1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Netlify (Free)
1. Drag and drop your project folder to Netlify
2. Or connect your GitHub repository
3. Automatic deployments on every push

### Vercel (Free)
1. Import your GitHub repository
2. Automatic deployments and optimizations

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own use. If you make improvements, consider sharing them back with the community!

## 📧 Support

If you have questions or need help customizing your portfolio, feel free to reach out or create an issue in the repository.

---

**Happy coding! 🎉**