import Card from "./Card/Card.jsx";

function App() {
    return(
        <>
            <Card name="Pikachu" imgUrl="https://img.pokemondb.net/artwork/avif/pikachu.avif" desc="Pikachu is an Electric type Pokémon introduced in Generation 1."/>
            <Card name="Bidoof" imgUrl="https://img.pokemondb.net/artwork/avif/bidoof.avif" desc="Bidoof is a Normal type Pokémon introduced in Generation 4."/>
            <Card name="Ralts" imgUrl="https://img.pokemondb.net/artwork/avif/ralts.avif" desc="Ralts is a Psychic/Fairy type Pokémon introduced in Generation 3."/>
            <Card name="Trubbish" imgUrl="https://img.pokemondb.net/artwork/avif/trubbish.avif" desc="Trubbish is a Poison type Pokémon introduced in Generation 5."/>
            <Card name="Charjabug" imgUrl="https://img.pokemondb.net/artwork/avif/charjabug.avif" desc="Charjabug is a Bug/Electric type Pokémon introduced in Generation 7."/>
        </>
    );
}

export default App;
