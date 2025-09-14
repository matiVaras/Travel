import { Marker } from "react-leaflet";
import L from "leaflet";

export default function CountryMarker({ country, onHover, onLeave, onClick }) {
    const circleIcon = new L.DivIcon({
        className: "custom-city-icon",
        html: `
        <div>${country.name}</div>
        `,
    });

    return (
        <Marker
            position={country.coords}
            icon={circleIcon}
            eventHandlers={{
                mouseover: () => onHover(country), // Se activa al pasar el cursor
                mouseout: () => onLeave(country),   // Se activa al salir el cursor
                click: () => onClick(country),      // Se activa al hacer clic
            }}
        >
        </Marker>
    );
}