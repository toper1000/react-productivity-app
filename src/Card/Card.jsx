import styles from "./Card.module.css"
import PropTypes from "prop-types"

function Card(props) {

    const {
        name="Pikachu",
        imgUrl="https://img.pokemondb.net/artwork/avif/pikachu.avif",
        desc="Pikachu is an Electric type Pokémon introduced in Generation 1.",
    } = props;

    return(
        <div className={styles.card}>
            <img src={imgUrl} alt={name} className={styles.profilePic}/>
            <h2>{name}</h2>
            <p>{desc}</p>
        </div>
    );
}
Card.propTypes = {
    name: PropTypes.string,
    imgUrl: PropTypes.string,
    desc: PropTypes.string,
}   

Card.defaultProps = {
    name: "Pikachu",
    imgUrl: "https://img.pokemondb.net/artwork/avif/pikachu.avif",
    desc: "Pikachu is an Electric type Pokémon introduced in Generation 1.",
}

export default Card