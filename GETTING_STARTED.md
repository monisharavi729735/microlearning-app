# 🚀 Getting Started - Growth Feed v2.0

Welcome! This guide will help you set up and start using your microlearning app in minutes.

## 📱 Step 1: Install Expo Go

**iPhone:**
1. Open App Store
2. Search "Expo Go"
3. Install

**Android:**
1. Open Play Store
2. Search "Expo Go"
3. Install

## 💻 Step 2: Install Node.js (if needed)

Check if you have it:
```bash
node --version
```

If not, download from [nodejs.org](https://nodejs.org/) (LTS version)

## 📦 Step 3: Set Up Project

```bash
# Extract the ZIP
unzip microlearning_feed_expo.zip
cd microlearning_feed_expo

# Install dependencies (takes 1-2 minutes)
npm install

# Start the app
npx expo start
```

## 📲 Step 4: Open on Your Phone

**iPhone:**
- Open Camera app
- Point at QR code
- Tap notification
- App opens in Expo Go!

**Android:**
- Open Expo Go app
- Tap "Scan QR Code"
- Point at QR code
- App loads!

## ✅ You're Ready!

You should see:
- Home screen with 4 learning categories
- "Create Custom Set" button at top
- Beautiful gradient cards

Try tapping a category to start learning!

## 🤖 Optional: Enable AI Document Upload

To create custom learning sets from your documents:

### Quick Setup (Google Gemini - Free):

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Get API Key"
3. Copy your key
4. Open `aiShredder.js` in a text editor
5. Replace line 3:
   ```javascript
   const GEMINI_API_KEY = 'paste-your-key-here';
   ```
6. Save and restart the app

That's it! Now you can upload documents.

### Test It:

1. Tap "Create Custom Set"
2. Upload a document (PDF, DOCX, TXT)
3. Enter a title
4. Tap "Generate Cards"
5. Wait 10-30 seconds
6. Start learning!

## 🎯 What to Upload

Good documents for testing:
- Course notes (500-2000 words)
- Articles or blog posts
- How-to guides
- Study materials
- Meeting notes
- Team wikis

The AI works best with:
- Clear, structured content
- 500-5000 words
- Educational material
- Single focused topic

## 💡 Tips

1. **No API Key?** No problem! Use the 4 built-in learning sets
2. **First Upload?** Try a simple text file to test
3. **Need Ideas?** Upload a Wikipedia article
4. **Custom Sets?** They're saved to your device permanently
5. **Streaks?** Each category tracks separately

## 🐛 Common Issues

**"Cannot find module" error:**
```bash
rm -rf node_modules
npm install
```

**Phone can't connect:**
- Same WiFi network for phone + computer?
- Firewall blocking connection?
- Try restarting expo server

**Upload not working:**
- API key configured in aiShredder.js?
- Internet connection active?
- File under 5MB?

## 📚 What's Next?

- Browse the 4 built-in categories
- Try uploading your first document
- Build your learning streak
- Create custom sets for your team
- Customize categories (see README.md)

## 🎨 Quick Customization

Want to change colors? Edit `cardSets.js`:

```javascript
color: ["#667eea", "#764ba2"] // Change these hex codes!
```

Popular gradients:
- Ocean: `["#2193b0", "#6dd5ed"]`
- Sunset: `["#ff6b6b", "#ee5a6f"]`
- Green: `["#56ab2f", "#a8e063"]`

## 🚀 Ready to Learn!

You're all set! Start exploring:

1. **Try a Built-in Set** → Learn best practices
2. **Upload a Document** → Create custom cards
3. **Build Your Streak** → Track progress
4. **Share with Team** → Spread knowledge

Happy learning! 🎉📱✨

---

**Need Help?** Check the full README.md for detailed documentation.
