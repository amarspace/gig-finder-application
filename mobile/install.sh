#!/bin/bash

echo "🚀 GigFinder Mobile - Installation Script"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found. Please run this script from the mobile/ directory."
    exit 1
fi

echo "📦 Installing dependencies..."
echo "This may take a few minutes..."
echo ""

# Create local cache directory to avoid permission issues
mkdir -p .npm-cache

# Install with local cache
npm install --cache .npm-cache --prefer-offline=false

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Installation successful!"
    echo ""
    echo "🎉 Next steps:"
    echo "   1. Start the development server:"
    echo "      npm start"
    echo ""
    echo "   2. Then press:"
    echo "      i - for iOS simulator"
    echo "      a - for Android emulator"
    echo "      w - for web browser"
    echo ""
    echo "📚 Documentation:"
    echo "   - QUICKSTART.md - Quick start guide"
    echo "   - README.md - Full documentation"
    echo "   - PROJECT_OVERVIEW.md - Project details"
    echo ""
    echo "🔗 Backend Connection:"
    echo "   The app connects to http://localhost:3000/api by default"
    echo "   Update src/services/api.ts to change the backend URL"
    echo ""
else
    echo ""
    echo "❌ Installation failed!"
    echo "   If you have npm cache permission errors, try:"
    echo "   rm -rf node_modules .npm-cache"
    echo "   mkdir -p .npm-cache"
    echo "   npm install --cache .npm-cache --prefer-offline=false"
    exit 1
fi
