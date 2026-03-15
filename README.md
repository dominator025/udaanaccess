# Udaan Access

"Your accessibility guide for Udaan 2026."

Udaan Access is a digital accessibility assistant platform designed for Udaan 2026, a large multi-venue student summit expected to host 3000+ participants from across India. The goal is to help participants with disabilities easily navigate the event venues and access support services through smart digital tools.

## Features

- **Responsive & Accessible UI**: Follows high contrast guidelines, supports keyboard navigation, includes a Dark Mode, and utilizes large, readable typography.
- **Interactive Event Map**: Uses Leaflet.js to pinpoint accessibility facilities like wheelchair routes, sign language interpreters, quiet rooms, and help desks.
- **Voice Navigation Guide**: Built-in voice directions using the Web Speech API to assist the visually impaired in navigating the venue.
- **Mock Live Captions**: A simulated real-time speech-to-text live captioning interface.
- **Help Request System**: An emergency form to dispatch volunteers instantly to specific locations.
- **Quiet Zone Locator**: Maps out sensory-friendly safe spaces indicating noise levels, lighting, and seating for neurodivergent participants.
- **Personalized Accessibility Profile**: A quick registration interface using Context API to provide smart, tailored suggestions and notifications based on individual accessibility needs.

## Tech Stack

- **Frontend**: React.js (Vite)
- **Styling**: Tailwind CSS (v3)
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Map**: Leaflet & React-Leaflet

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/dominator025/udaanaccess.git
   ```
2. Navigate to the project directory:
   ```bash
   cd udaanaccess
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and visit `http://localhost:5173`.

## Creators

- **Bhaskar Thakur**: Co-Creator & Developer
- **Srishti Arun**: Co-Creator & Accessibility Research Lead
