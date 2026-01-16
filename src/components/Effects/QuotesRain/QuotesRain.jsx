import { useMemo } from 'react';
import styles from "./QuotesRain.module.css"
import quotes from "../../../assets/quotes.json"

const shuffleArray = (array) => {
    const newArray = [...array];
    
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

function QuotesRain() {
    const shuffledQuotes = useMemo(() => shuffleArray(quotes), []);

    return(
        <div className={styles.rainContainer}>
            {shuffledQuotes.map((quote, index) => {
                const randomSpot = Math.random() * 45 + 5;

                return(
                    <div 
                        key={index}
                        className={styles.fallingQuote}
                        style={{
                            animationDelay: `${index*3}s`,
                            animationDuration: `60s`,
                            left: `${randomSpot}%`,
                            fontSize: `${0.8 + Math.random() * 0.3}rem`
                        }}
                    >
                        {quote.text}
                    </div>
                );
            })}
        </div>
    );
}

export default QuotesRain;