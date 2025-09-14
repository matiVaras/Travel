import { useState } from 'react';

export default function CountryDetail({ country, onFocus }) {
    // State to track the index of the currently open monument
    const [openMonumentIndex, setOpenMonumentIndex] = useState(null);

    // Function to handle the click event and toggle the monument's details
    const handleToggle = (index) => {
        setOpenMonumentIndex(openMonumentIndex === index ? null : index);
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-8 h-full">
            <header>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 text-center leading-tight">
                    {country.name}
                </h2>
                <img
                    src={country.img}
                    alt={`Bandera de ${country.name}`}
                    className="w-24 h-24 object-cover rounded-full shadow-lg border-4 border-white transform transition-transform duration-300 hover:scale-110"
                />
            </header>

            <main>
                <h3>
                    Monumentos Principales
                </h3>
                <ul>
                    {country.monuments.map((m, i) => (
                        <li
                            key={i} 
                            // Add a cursor pointer to indicate the item is clickable
                        
                            onClick={() => handleToggle(i)} // Attach the click handler
                        >
                            <div>
                                <h4>
                                    {m.name}
                                    {/* Display an arrow icon based on the state */}
                                    <span>
                                        {openMonumentIndex === i ? ' -' : ' +'}
                                    </span>
                                </h4>
                                {/* Conditionally render the details */}
                                {openMonumentIndex === i && m.year && (
                                    <p>
                                        <span>Fundado/Construido:</span> {m.year}
                                    </p>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </main>

            <footer className="mt-auto">
                {/* <button
                    className="w-full px-6 py-3 rounded-xl bg-gray-900 text-white text-base font-semibold shadow-lg hover:bg-gray-700 transition-colors duration-300 transform hover:scale-105"
                    onClick={onFocus}
                >
                    Centrarse y acercar
                </button> */}
            </footer>
        </div>
    );
}