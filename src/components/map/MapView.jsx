import { MapContainer, TileLayer, useMap } from "react-leaflet";
import CountryMarker from "./CountryMarker";
import countries from "../../data/countries";
import 'leaflet/dist/leaflet.css';

// In MapView.jsx
import { useEffect } from 'react'; // Don't forget to import useEffect

function FlyTo({ position, zoom }) {
    const map = useMap();

    useEffect(() => {
        if (position) {
            map.flyTo(position, zoom ?? 6, { duration: 0.8 });
        }
    }, [map, position, zoom]); // Add the dependencies here

    return null;
}


export default function MapView({ onHover, onLeave, onClick, flyTo }) {
    return (
        <MapContainer center={[54.0, 15.0]} zoom={4} minZoom={3} style={{ height: "100%", width: "100%" }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />


            {countries.map((c) => (
                <CountryMarker
                    key={c.code}
                    country={c}
                    onHover={onHover}
                    onLeave={(co) => onLeave(co)}
                    onClick={onClick}
                />
            ))}


            {flyTo && <FlyTo position={flyTo.pos} zoom={flyTo.zoom} />}
        </MapContainer>
    );
}