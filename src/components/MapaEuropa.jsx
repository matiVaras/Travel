import { useState } from "react";
import MapView from "./map/MapView";
import ResizableSidebar from "./ui/ResizableSidebar";

export default function MapaEuropa() {
    const [hovered, setHovered] = useState(null);
    const [selected, setSelected] = useState(null);
    const [flyTo, setFlyTo] = useState(null);

    return (
        <div className="mapa-container">
            <div className="map-view-container">
                <MapView
                    onHover={(c) => {
                        // La lógica de onHover se puede mantener así para evitar el parpadeo
                        // si el usuario aún no ha hecho clic.
                        if (!selected) {
                            setHovered(c);
                        }
                    }}
                    onLeave={() => {
                        if (!selected) {
                            setHovered(null);
                        }
                    }}
                    onClick={(c) => {
                        // Lógica corregida: siempre actualiza el estado 'selected' con el nuevo país
                        // Si el país clicado es el mismo que el seleccionado, lo deselecciona.
                        // Si no, lo establece como el nuevo seleccionado.
                        setSelected(selected?.code === c.code ? null : c);
                        setFlyTo({ pos: c.coords, zoom: 6 });
                    }}
                    flyTo={flyTo}
                />
            </div>
            <ResizableSidebar 
                hovered={hovered} 
                selected={selected}
                setFlyTo={setFlyTo}
                setSelected={setSelected}
            />
        </div>
    );
}