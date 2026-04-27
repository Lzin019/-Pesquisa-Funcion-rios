import styles from './CardFuncionario.module.css';

function CardFuncionario({ dados }) {
    return (
        <div className={styles.card}>
            <img src={dados.foto} alt={dados.nome} className={styles.foto} />
            <h3>{dados.nome}</h3>
            <p>{dados.cargo}</p>
        </div>
    );
}

export default CardFuncionario;