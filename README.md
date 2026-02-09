# 🚀 Growth Feed - Microlearning App v2.0

A TikTok-style microlearning app with AI-powered document processing. Upload any document and let AI generate bite-sized learning cards!

## ✨ New Features in v2.0

- **📱 Home Page with Categories** - Browse built-in learning sets
- **📄 Document Upload** - Upload PDFs, DOCX, or text files
- **🤖 AI Card Generation** - Automatically create learning cards from documents
- **💾 Custom Sets** - Save and manage your own learning sets
- **🎨 Multiple Categories** - Software Engineering, Product Management, Marketing, Leadership
- **🗑️ Delete Custom Sets** - Manage your library

## 📱 Quick Start

### Prerequisites

- Node.js (v16+)
- Expo Go app ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

```bash
# Extract and navigate
unzip microlearning_feed_expo.zip
cd microlearning_feed_expo

# Install dependencies
npm install

# Start the app
npx expo start
```

Scan the QR code with Expo Go to run on your phone!

## 🎯 How It Works

### 1. Browse Categories
- Choose from 4 built-in learning sets
- Each set has 5 professionally crafted cards
- Topics: Software Engineering, Product Management, Marketing, Leadership

### 2. Create Custom Sets
- Tap "Create Custom Set" button
- Upload a document (PDF, DOCX, TXT)
- AI analyzes and generates 5-8 learning cards
- Cards saved to your library

### 3. Learn & Track Progress
- Answer quiz questions on each card
- Build your streak with correct answers
- Progress tracked per category

## 🤖 AI Integration Setup

The app can generate cards from documents using AI. To enable this:

### Option 1: Google Gemini (Recommended - Free Tier Available)

1. Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

2. Open `aiShredder.js` and update line 3:
```javascript
const GEMINI_API_KEY = 'your-actual-api-key-here';
```

3. Done! Upload a document to test it.

### Option 2: OpenAI

1. Get API key from [OpenAI](https://platform.openai.com/api-keys)

2. Open `aiShredder.js` and update line 4:
```javascript
const OPENAI_API_KEY = 'your-actual-api-key-here';
```

3. In `HomeScreen.js`, line 79, change:
```javascript
const generatedSet = await generateCardSetFromDocument(
  fileContent,
  setTitle,
  'openai' // Changed from 'gemini'
);
```

### Testing Without API Keys

The app works perfectly without AI integration:
- 4 built-in learning sets available
- You just won't be able to upload custom documents
- All other features work normally

## 📂 Project Structure

```
microlearning_feed_expo/
├── App.js                 # Navigation setup
├── HomeScreen.js          # Category selection & upload
├── LearningScreen.js      # Card display & quizzes
├── cardSets.js           # Data storage & management
├── aiShredder.js         # AI document processing
├── package.json          # Dependencies
├── app.json             # Expo configuration
└── assets/              # App icons
```

## 🎨 Customization

### Add New Built-in Categories

Edit `cardSets.js` and add to `CARD_SETS`:

```javascript
"new-category": {
  id: "new-category",
  title: "Your Category",
  description: "What this teaches",
  icon: "🎯",
  color: ["#startColor", "#endColor"],
  cards: [
    {
      hook: "🚀 Your Hook",
      insight: "Your insight",
      question: "Your question?",
      options: ["A", "B", "C", "D"],
      correctAnswer: 1
    },
    // Add 4-9 more cards...
  ]
}
```

### Change Category Colors

Each category has a gradient. Popular gradients:

```javascript
// Purple (default)
color: ["#667eea", "#764ba2"]

// Ocean Blue
color: ["#2193b0", "#6dd5ed"]

// Sunset Orange
color: ["#ff6b6b", "#ee5a6f"]

// Fresh Green
color: ["#56ab2f", "#a8e063"]

// Pink Passion
color: ["#f093fb", "#f5576c"]
```

## 📱 Supported Document Types

- **Text Files** (.txt, .md)
- **PDFs** (.pdf)
- **Word Documents** (.docx)
- **Rich Text** (.rtf)

Maximum recommended file size: 5MB

## 🔧 Tech Stack

- **React Native** 0.73.0
- **Expo** ~50.0.0
- **React Navigation** 6.x
- **Expo Document Picker** - File uploads
- **Expo File System** - File reading
- **AsyncStorage** - Local data persistence
- **React Native Reanimated** - Smooth animations
- **Google Gemini API** - AI card generation (optional)

## 🚀 Building for Production

### Android APK

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK
eas build --platform android --profile preview
```

### iOS IPA

```bash
# Build for iOS
eas build --platform ios --profile preview
```

## 💡 Tips & Best Practices

### For Best AI Results:

1. **Document Length**: 500-5000 words ideal
2. **Clear Structure**: Use headings and bullet points
3. **Focused Content**: One topic per document
4. **Good Examples**: Course notes, articles, guides, summaries

### For Document Upload:

- Break large documents into chapters
- Remove unnecessary formatting
- Include only relevant content
- Plain text works great!

## 🐛 Troubleshooting

### "API key not configured" error
- Check that you've updated `aiShredder.js` with your actual API key
- Make sure there are no quotes or spaces in the key

### Document upload fails
- Check file size (under 5MB recommended)
- Try simpler formats (TXT instead of complex PDFs)
- Ensure file is readable (not password protected)

### Cards don't generate
- Verify API key is correct
- Check internet connection
- Try with a simpler document first
- Look at console for detailed error messages

### App crashes on upload
- File might be too large
- Try clearing app data and restarting
- Update to latest Expo version

## 📊 Data Storage

- **Built-in Sets**: Hardcoded in `cardSets.js`
- **Custom Sets**: Stored in AsyncStorage with key `@custom_card_sets`
- **Streaks**: Per-category in AsyncStorage with key `streak_{setId}`

All data persists between sessions!

## 🔐 Privacy & Security

- All uploaded documents processed locally (read on device)
- Only text content sent to AI API for processing
- No data stored on external servers
- Custom sets stored only on your device
- Delete custom sets anytime

## 🎯 Use Cases

- **Corporate Training**: Upload company docs, create training modules
- **Education**: Convert textbooks into flashcards
- **Onboarding**: New hire materials → bite-sized lessons
- **Exam Prep**: Study notes → quiz cards
- **Knowledge Sharing**: Team wikis → learning sets

## 🆕 Version History

### v2.0 (Current)
- Added home page with category selection
- Document upload with AI processing
- Custom learning set creation
- Multiple built-in categories
- Delete custom sets feature

### v1.0
- Initial release
- Single hardcoded learning set
- Basic quiz functionality
- Streak tracking

## 📄 License

MIT License - Free to use and modify!

## 🤝 Contributing

Have ideas? Found bugs? Contributions welcome!

This project is designed to be easily extensible.

## 📞 Support

- **Expo Issues**: [Expo Documentation](https://docs.expo.dev/)
- **React Native**: [React Native Docs](https://reactnative.dev/)
- **AI APIs**: 
  - [Gemini API Docs](https://ai.google.dev/docs)
  - [OpenAI API Docs](https://platform.openai.com/docs)

---

Built with ❤️ for the future of microlearning

**Ready to transform documents into knowledge?** 🚀📱✨
