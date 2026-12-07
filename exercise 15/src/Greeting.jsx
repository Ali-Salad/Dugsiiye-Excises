import { useContext } from "react";
import LanguageContext from "./LanguageContext";

const words = [
    { id: 1, en: "Goodbye", es: "Adiós" },
    { id: 2, en: "Yes", es: "Sí" },
    { id: 3, en: "No", es: "No" },
    { id: 4, en: "Thank you", es: "Gracias" },
    { id: 5, en: "Water", es: "Agua" },
    { id: 6, en: "House", es: "Casa" },
    { id: 7, en: "Friend", es: "Amigo" },
    { id: 8, en: "Time", es: "Tiempo" },
    { id: 9, en: "Day", es: "Día" },
];

const Greeting = () => {
    const language = useContext(LanguageContext);

    return (
        <ul>
            {words.map((word) => (
                <li key={word.id}>{word[language]}</li>
            ))}
        </ul>
    );
};

export default Greeting;