# GDPR Guard - AI-Powered Compliance Scanner

An advanced web application that provides comprehensive GDPR compliance scanning and analysis for websites.

## Features

- **AI-Powered Analysis**: Advanced algorithms analyze website compliance with GDPR regulations
- **Cookie Classification**: Categorizes cookies as strictly necessary, performance-related, or tracking cookies
- **Security Scanning**: HTTPS/SSL verification, XSS vulnerability detection, OWASP ZAP integration
- **Third-Party Script Analysis**: Identifies and analyzes third-party scripts for GDPR compliance
- **Accessibility Compliance**: WCAG compliance assessment with detailed recommendations
- **Network Security**: Nmap integration for port and service vulnerability scanning
- **Comprehensive Reporting**: Detailed compliance reports with export functionality (JSON/PDF)
- **Real-time Scanning**: Live website analysis with progress tracking

## Getting Started

### Local Development

1. Clone the repository:
```bash
git clone <YOUR_GIT_URL>
cd gdpr-guard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

### Build for Production

```bash
npm run build
```

## Technologies Used

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens
- **State Management**: TanStack Query for server state
- **Routing**: React Router DOM
- **Form Handling**: React Hook Form with Zod validation
- **Charts**: Recharts for data visualization

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── ComplianceReport.tsx
│   ├── ScanForm.tsx
│   └── ScanProgress.tsx
├── pages/              # Page components
├── utils/              # Utility functions
│   └── gdprScanner.ts  # Core scanning logic
├── hooks/              # Custom React hooks
└── lib/                # Library configurations
```

## Key Components

- **ScanForm**: URL input and scan configuration
- **ScanProgress**: Real-time scan progress tracking
- **ComplianceReport**: Comprehensive results display with export functionality
- **gdprScanner**: Core scanning engine with AI-powered analysis

## Deployment

This project can be deployed to any static hosting service such as:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

Build the project using `npm run build` and deploy the `dist` folder.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.