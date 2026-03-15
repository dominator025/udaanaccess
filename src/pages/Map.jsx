import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { motion } from 'framer-motion';
import L from 'leaflet';
import { useAccessibility } from '../context/AccessibilityContext';

// Fix for default Leaflet markers
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const LOCATIONS = [
    { id: 1, name: 'Main Auditorium', type: 'Venue', lat: 28.6139, lng: 77.2090, desc: 'Opening Ceremony. Wheelchair accessible route.' },
    { id: 2, name: 'Help Desk A', type: 'Help', lat: 28.6145, lng: 77.2085, desc: 'Sign Language Interpreters available here.' },
    { id: 3, name: 'Quiet Room 1', type: 'Quiet', lat: 28.6135, lng: 77.2100, desc: 'Low noise, dim lighting. Suitable for neurodivergent participants.' },
    { id: 4, name: 'Accessible Washroom', type: 'Washroom', lat: 28.6140, lng: 77.2105, desc: 'Spacious, grab bars installed.' },
    { id: 5, name: 'Tactile Path End', type: 'Path', lat: 28.6148, lng: 77.2098, desc: 'Tactile paving from main gate ends here.' }
];

export default function Map() {
    const { speakHandler } = useAccessibility();

    const handleMarkerClick = (loc) => {
        speakHandler(`${loc.name}. ${loc.desc}`);
    };

    return (
        <div className="py-12 px-4 max-w-7xl mx-auto dark:text-white flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full text-center mb-8"
            >
                <h1 className="text-4xl font-bold text-primary dark:text-indigo-400 mb-4">Interactive Event Map</h1>
                <p className="text-lg text-gray-700 dark:text-gray-300">Navigate Udaan 2026 confidently. Click markers for details and voice guidance.</p>
            </motion.div>

            <div className="w-full h-[600px] rounded-2xl overflow-hidden shadow-xl border-4 border-indigo-100 dark:border-gray-700 focus-within:ring-4 focus-within:ring-accent">
                <MapContainer center={[28.614, 77.209]} zoom={17} scrollWheelZoom={false} className="w-full h-full">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {LOCATIONS.map(loc => (
                        <Marker key={loc.id} position={[loc.lat, loc.lng]} eventHandlers={{ click: () => handleMarkerClick(loc) }}>
                            <Popup>
                                <div className="text-base">
                                    <h3 className="font-bold text-primary">{loc.name}</h3>
                                    <p className="text-sm font-medium text-gray-600 mb-2">{loc.type}</p>
                                    <p>{loc.desc}</p>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            <div className="w-full mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Venue', 'Help', 'Quiet', 'Washroom'].map(type => (
                    <div key={type} className="flex items-center space-x-2 bg-white dark:bg-gray-800 p-3 rounded-lg shadow border border-gray-100 dark:border-gray-700">
                        <div className="w-4 h-4 bg-primary rounded-full"></div>
                        <span className="font-medium text-gray-800 dark:text-gray-200">{type}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
