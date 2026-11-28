# John Angelo Concepcion — Developer Portfolio

Personal portfolio website for **John Angelo Concepcion**, a Computer Engineering graduate from Pamantasan ng Lungsod ng Maynila. The site presents selected software, web, IoT, and embedded-systems work, along with experience, technical skills, achievements, and contact details.

**Live portfolio:** https://john-angelo.vercel.app  
**LinkedIn:** https://www.linkedin.com/in/john-angelo-concepcion-09051b381/

## About the website

This is a single-page React application with client-side routing and dedicated sections for:

- Home and professional introduction
- Project gallery and individual project case studies
- Experience timeline
- Technical stack
- Certifications and achievements
- Blog and visual archive
- An AI-assisted portfolio chat interface

The chat interface sends conversation messages to a Vercel serverless function, which calls the Groq API. The API key is read from an environment variable and should never be committed to the repository.

## Selected projects

| Project | Summary | Technologies shown in this portfolio |
| --- | --- | --- |
| **GaSolve — LPG Safety Monitoring** | Academic IoT prototype for LPG leak detection, tank-weight monitoring, and automatic valve shutoff. | ESP32, MQ-6 gas sensor, load cell, servo/valve mechanism, React Native |
| **Airlink — Encrypted Message Transmission** | Embedded message-transmission project developed for an AFP-related academic collaboration. | ESP32, ATECC608A cryptographic chip |
| **Blood Bank Management System** | Web-based system with a browser-based interface and Laravel API for user access and blood inventory operations. | HTML, CSS, JavaScript, Laravel, PHP |
| **Hotellium — Hotel Reservation System** | Web application for room browsing, customer reservations, and administrative booking management. | PHP, Laravel, Blade, Tailwind CSS |
| **SightSecure — Pharmaceutical Screening Prototype** | Image-based product screening using visual embeddings and brand-colour comparison. | Python, FastAPI, PyTorch, ResNet50, OpenCV, Next.js, TypeScript |
| **HabiTab — Habit Tracker** | Weekly habit tracker with daily completion and streak tracking. | React, TypeScript, Tailwind CSS, Vite |
| **ClimaDesk — Weather Application** | Desktop weather application that retrieves current weather information from an external API. | Python, PyQt5, OpenWeatherMap API |

Project descriptions are summaries of the work represented in this portfolio. Each project page contains additional context and supporting media.

## Technology

- **Frontend:** React 19, JavaScript, React Router, CSS
- **Build tooling:** Vite
- **Visual effects:** OGL
- **Backend function:** Vercel Serverless Functions
- **AI service:** Groq API
- **Deployment:** Vercel

## Run locally

### Requirements

- Node.js and npm
- Vercel CLI (only needed to run the serverless chat function locally)

### Install dependencies

~~~bash
npm install
~~~

### Run the website

~~~bash
npm run dev
~~~

Vite serves the frontend locally. The /api/chat serverless function is not served by the standard Vite development server.

### Run the chat function locally

1. Copy .env.example to .env and set GROQ_API_KEY to your own key.
2. Link the project to your Vercel project.
3. Run the Vercel development server.

~~~bash
npx vercel link
npx vercel dev
~~~

Keep .env out of Git. Do not paste API keys into source code, screenshots, or public issues.

## Available scripts

| Command | Description |
| --- | --- |
| npm run dev | Start the Vite development server |
| npm run build | Build the production frontend |
| npm run preview | Preview the production build locally |
| npm run lint | Run ESLint |

## Repository structure

~~~text
.
├── api/
│   └── chat.js                 # Vercel serverless chat endpoint
├── public/                     # Project images and portfolio media
├── src/
│   ├── components/             # Reusable UI components
│   ├── layouts/                # Shared page layout
│   └── pages/                  # Portfolio pages
├── .env.example                # Environment-variable template
├── package.json
├── vercel.json
└── README.md
~~~

## Contact

- **Email:** johnangeloconcepcion8@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/john-angelo-concepcion-09051b381/
- **Portfolio:** https://john-angelo.vercel.app
