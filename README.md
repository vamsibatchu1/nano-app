# RoomStyle AI - Furniture Recommendation & Styling App

A complete responsive web app that implements AI-powered furniture recommendation and styling using Next.js 14, shadcn/ui, and Tailwind CSS.

## 🚀 Features

- **AI-Powered Room Styling**: Upload room photos and get AI-generated design variations
- **Theme Selection**: Choose from 8 different design themes (Scandinavian, Minimal, Industrial, Boho, etc.)
- **Tinder-Style Interface**: Swipe through design variations with like/dislike functionality
- **Save Favorites**: Save liked designs to your personal collection
- **Download Images**: Download individual designs or all saved designs
- **Mobile-First Design**: Fully responsive with mobile-optimized UI
- **Smooth Animations**: Framer Motion animations for enhanced UX

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components
- **Framer Motion** for animations
- **react-dropzone** for image uploads
- **Lucide React** for icons
- **Sonner** for toast notifications

## 📱 Pages & Features

### 1. Home Page (`/`)
- Hero section with compelling headline
- Feature showcase cards
- Call-to-action button to get started

### 2. Upload Page (`/upload`)
- Drag & drop image uploader
- Theme selection dropdown
- Image preview and validation
- Generate designs button

### 3. Results Page (`/results`)
- Tinder-style swipe interface
- Card-based design display
- Like/Dislike/Save actions
- Download functionality
- Progress indicators

### 4. My Designs Page (`/saved`)
- Grid layout of saved designs
- Individual and bulk download
- Remove designs functionality
- Share functionality

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nanoapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design Themes

The app supports 8 different design themes:
- **Scandinavian** - Clean, minimal Nordic style
- **Minimal** - Simple, uncluttered design
- **Industrial** - Raw, urban aesthetic
- **Boho** - Eclectic, free-spirited style
- **Modern** - Contemporary, sleek design
- **Traditional** - Classic, timeless elegance
- **Japandi** - Japanese minimalism meets Scandinavian design
- **Mid-Century** - 1950s-60s inspired furniture

## 🔧 API Endpoints

### POST `/api/generate`
Generates design variations based on uploaded image and selected theme.

**Request:**
- `image`: File (image file)
- `theme`: string (selected theme)

**Response:**
```json
{
  "success": true,
  "designs": [
    {
      "id": "scandinavian-1",
      "imageUrl": "https://...",
      "theme": "scandinavian",
      "title": "Scandinavian Variation 1",
      "description": "A beautiful scandinavian inspired design...",
      "generatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "originalTheme": "scandinavian"
}
```

## 🎯 Key Components

### Navigation
- Bottom navigation bar for mobile
- Active state indicators
- Smooth transitions

### Image Uploader
- Drag & drop functionality
- File validation (type, size)
- Image preview
- Remove functionality

### Design Cards
- Swipeable interface
- Overlay information
- Action buttons
- Download FAB

### Saved Designs
- Grid layout
- Bulk operations
- Individual actions
- Empty state handling

## 📱 Mobile Optimization

- Touch-friendly interface
- Swipe gestures for design browsing
- Mobile-first responsive design
- Bottom navigation for easy thumb access
- Optimized image loading and caching

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **shadcn/ui** for consistent component design
- **CSS Variables** for theme customization
- **Responsive breakpoints** for all screen sizes
- **Dark mode support** (built-in with shadcn/ui)

## 🔄 State Management

- React hooks for local state
- localStorage for persistence
- URL parameters for sharing
- Toast notifications for feedback

## 🚀 Deployment

The app is ready for deployment on platforms like:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Railway**
- **AWS Amplify**

### Build for Production
```bash
npm run build
npm start
```

## 🔮 Future Enhancements

- **Real AI Integration**: Replace mock API with actual Gemini Nano Banana model
- **User Accounts**: Authentication and cloud storage
- **Social Features**: Share designs with community
- **AR Preview**: Augmented reality room visualization
- **Shopping Integration**: Direct links to furniture products
- **Advanced Filters**: Color, budget, room type filters
- **Design History**: Track all generated designs
- **Collaboration**: Share designs with family/friends

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@roomstyle-ai.com or create an issue in the repository.

---

Built with ❤️ using Next.js, shadcn/ui, and Tailwind CSS.
