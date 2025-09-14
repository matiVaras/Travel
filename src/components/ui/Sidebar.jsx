import CountryDetail from "./CountryDetail";
// import travelIcon from '../../img/travel.png'; // Importa la imagen como un módulo

export default function Sidebar({ hovered, setFlyTo }) {
    return (
        <aside className="sidebar">
            <div className="flex items-center gap-2 mb-6">
                <h2 className="text-xl font-semibold">Pasa el cursor por un país para ver sus monumentos aquí.</h2>
            </div>

            {!hovered && (
                <div className="text-gray-600 text-center px-4 py-8 rounded-lg bg-gray-100">
                    {/* <p>Pasa el cursor por un país para ver sus monumentos aquí.</p> */}
                    {/* <img
                        src={travelIcon} // Usa la variable importada aquí
                        alt="Travel Icon"
                        className="w-24 h-24 object-cover rounded-lg shadow-lg"
                    /> */}
                </div>
            )}

            {hovered && (
                <CountryDetail
                    country={hovered}
                    onFocus={() => setFlyTo({ pos: hovered.coords, zoom: 6 })}
                />
            )}
        </aside>
    );
}