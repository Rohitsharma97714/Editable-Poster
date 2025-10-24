# Editable HTML Poster

A powerful web-based application for creating and editing HTML posters with drag-and-drop functionality, image cropping, and real-time editing capabilities.

![Editable HTML Poster](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Editable+HTML+Poster)

## ✨ Features

### Core Functionality
- **HTML Import/Export**: Import existing HTML files or paste HTML content directly
- **Drag & Drop**: Intuitive drag-and-drop interface for positioning elements
- **Real-time Editing**: Edit text content inline by double-clicking elements
- **Element Selection**: Click to select and modify any element on the stage
- **Zoom & Pan**: Zoom in/out and pan around the poster for precise editing

### Image Management
- **Image Upload**: Upload images directly from your device
- **URL Input**: Add images via URL
- **Crop Ratios**: Apply preset crop ratios (1:1, 4:3, 16:9, 3:2) or custom ratios
- **Object Fit Controls**: Choose how images fit within their containers (Fill, Contain, Cover, None, Scale Down)
- **Dimensions**: Set custom width and height for images

### Text Editing
- **Typography Controls**: Adjust font size and color
- **Inline Editing**: Double-click text elements to edit content
- **Rich Text Support**: Support for headings (H1-H6) and paragraphs

### User Interface
- **Properties Panel**: Comprehensive panel for editing element properties
- **Element Tree**: Hierarchical view of all elements in the poster
- **Responsive Design**: Works seamlessly across different screen sizes
- **Clean UI**: Modern, intuitive interface with Tailwind CSS

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/editable-html-poster.git
   cd editable-html-poster
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📖 Usage

### Getting Started
1. **Import HTML**: Use the "Import HTML" button to load existing HTML content
2. **Add Elements**: Click "Add Text" or "Add Image" to create new elements
3. **Edit Elements**: Click on any element to select it and modify properties in the right panel
4. **Position Elements**: Drag elements around the stage to position them
5. **Export**: Click "Export" to download your poster as HTML

### Working with Images
1. **Add an Image**: Click "Add Image" or import HTML containing images
2. **Upload**: Use the file upload in the Properties panel
3. **Crop**: Select a crop ratio from the "Crop & Transform" section
4. **Customize**: Choose object fit and adjust dimensions as needed

### Keyboard Shortcuts
- **Enter**: Confirm text editing
- **Escape**: Cancel text editing
- **Delete**: Remove selected element (with confirmation)

## 🛠️ Technical Details

### Built With
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **@dnd-kit/core** - Drag and drop functionality
- **DOMPurify** - HTML sanitization

### Project Structure
```
editable-html-poster/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Main page
│   │   └── globals.css     # Global styles
│   ├── components/         # React components
│   │   ├── Stage.tsx       # Main editing area
│   │   ├── PropertiesPanel.tsx # Element properties
│   │   ├── Toolbar.tsx     # Top toolbar
│   │   └── ElementTree.tsx # Element hierarchy
│   ├── hooks/              # Custom React hooks
│   │   └── useStage.ts     # Main state management
│   ├── lib/                # Utility libraries
│   │   ├── sanitizer.ts    # HTML sanitization
│   │   └── htmlParser.ts   # HTML parsing
│   └── types/              # TypeScript definitions
│       └── index.ts        # Type definitions
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

### Key Components

#### Stage Component
The main editing area where elements are displayed and manipulated. Handles:
- Element rendering
- Drag and drop
- Selection
- Zoom and pan

#### Properties Panel
Provides controls for editing selected elements:
- Element type display
- Text content editing
- Typography settings
- Image properties
- Dimensions
- Crop and transform options
- Position controls

#### useStage Hook
Central state management for the application:
- Element CRUD operations
- Selection management
- Import/export functionality
- Zoom and pan state

## 🔧 Configuration

### Environment Variables
No environment variables are required for basic functionality.

### Customization
The application can be customized by modifying:
- **Colors and styling**: Edit `tailwind.config.js` and CSS files
- **Default element properties**: Modify the `addElement` function in `useStage.ts`
- **Crop ratios**: Add new ratios in the PropertiesPanel component
- **Supported file types**: Update file input accept attributes

## 📝 API Reference

### useStage Hook

```typescript
const {
  state,           // Current application state
  importHTML,      // (html: string) => void
  selectElement,   // (element: HTMLElement | null, data: ElementData | null) => void
  updateElement,   // (elementId: string, updates: Partial<ElementData>) => void
  deleteElement,   // (elementId: string) => void
  addElement,      // (type: 'text' | 'image') => void
  exportHTML,      // () => void
  zoomIn,          // () => void
  zoomOut,         // () => void
  resetZoom,       // () => void
  startPan,        // () => void
  endPan,          // () => void
  pan              // (deltaX: number, deltaY: number) => void
} = useStage();
```

### ElementData Interface

```typescript
interface ElementData {
  id: string;
  type: string;
  tagName: string;
  attributes: Record<string, string>;
  style: Record<string, string>;
  content?: string;
  children?: ElementData[];
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Use TypeScript for all new code
- Follow existing code style and patterns
- Add proper error handling
- Test new features thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [dnd-kit](https://dndkit.com/) for drag and drop functionality
- [DOMPurify](https://github.com/cure53/DOMPurify) for HTML sanitization

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Review existing issues for similar problems

---

**Happy Poster Editing! 🎨**
