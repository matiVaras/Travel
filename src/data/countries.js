import barcelonaImg from "../img/barcelona.jpg";
import madridImg from "../img/madrid.jpg";
import malagaImg from "../img/malaga.jpg"; 
import valenciaImg from "../img/valencia.jpg";

const city = [
    {
        // code: "ES",
        name: "Barcelona",
        coords: [41.381, 2.17400],
        monuments: [
            { name: "La Sagrada Familia", year: "1882" },
            { name: "Parque Güell", year: "1914" },
            { name: "Casa Batlló", year: "1904" },
            { name: "Barrio Gótico", year: "Siglo XIV" },
            { name: "Camp Nou", year: "1957" },
        ],
        img: barcelonaImg,
    },
    {
        name: "Madrid",
        coords: [40.4163, -3.7038],
        monuments: [
            { name: "Palacio Real de Madrid", year: "1751" },
            { name: "Museo Nacional del Prado", year: "1819" },
            { name: "Plaza Mayor", year: "1619" },
            { name: "Parque del Buen Retiro", year: "1630" },
            { name: "Estadio Santiago Bernabéu", year: "1947" },
        ],
        img: madridImg,
    },
    {
        name: "Málaga",
        coords: [36.7212, -4.4217],
        monuments: [
            { name: "Alcazaba de Málaga", year: "Siglo XI" },
            { name: "Teatro Romano", year: "Siglo I a.C." },
            { name: "Catedral de Málaga", year: "1528" },
            { name: "Castillo de Gibralfaro", year: "Siglo XIV" },
        ],
        img: malagaImg,
    },
    {
        name: "Valencia",
        coords: [39.4699, -0.3774],
        monuments: [
            { name: "Ciudad de las Artes y las Ciencias", year: "1998" },
            { name: "Mercado Central", year: "1914" },
            { name: "Lonja de la Seda", year: "1482" },
            { name: "Catedral de Valencia", year: "Siglo XIII" },
        ],
        img: valenciaImg,
    },
];

export default city;