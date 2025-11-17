# Phone Number Location Checker

A modern web application to check phone number locations and generate shareable links. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

✨ **Phone Number Validation** - Validates phone numbers using international standards
🌍 **Location Detection** - Identifies country and region from phone numbers
📱 **Number Type Detection** - Determines if the number is mobile, landline, VoIP, etc.
🔗 **Shareable Links** - Generate unique URLs to share phone number information
📋 **Copy to Clipboard** - Easy one-click copying of shareable links
🎨 **Beautiful UI** - Modern, responsive design with gradient backgrounds
🌙 **Dark Mode Ready** - Supports dark mode preferences

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd phone-location-checker
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Usage

### Checking a Phone Number

1. Enter a phone number with its country code (e.g., `+1 555 123 4567`, `+44 20 7946 0958`, `+91 98765 43210`)
2. Click the "Check" button
3. View the results including:
   - Country and country code
   - Number type (Mobile, Landline, VoIP, etc.)
   - National number
   - Formatted versions (International, National, URI)

### Sharing Results

1. After checking a phone number, scroll down to the "Share This Result" section
2. Copy the generated link using the "Copy Link" button
3. Share the link with anyone - when they open it, the phone number will be automatically checked

### Example Phone Numbers

- **US**: +1 555 123 4567
- **UK**: +44 20 7946 0958
- **India**: +91 98765 43210
- **Germany**: +49 30 12345678
- **Australia**: +61 2 1234 5678

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Phone Parsing**: libphonenumber-js
- **Deployment Ready**: Optimized for Vercel, Netlify, or any Node.js hosting

## Project Structure

```
phone-location-checker/
├── app/
│   ├── page.tsx          # Main application page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── public/               # Static assets
├── package.json          # Dependencies
└── README.md            # This file
```

## Features in Detail

### Phone Number Parsing
Uses the industry-standard `libphonenumber-js` library to parse and validate phone numbers according to international standards.

### Location Detection
Automatically detects:
- Country name and code
- Country calling code
- Number type (Mobile, Landline, Toll-Free, VoIP, etc.)
- National number format

### Shareable Links
Generate URLs with encoded phone numbers that can be shared via:
- Email
- Messaging apps
- Social media
- QR codes

### Responsive Design
- Mobile-first design
- Works on all screen sizes
- Touch-friendly interface
- Accessible components

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

The project includes:
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for consistent styling
- Next.js best practices

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue on the project repository.

---

Built with ❤️ using Next.js and Tailwind CSS
