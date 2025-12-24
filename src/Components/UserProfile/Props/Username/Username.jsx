import styles from './Username.module.css';

function Username({ username, children }) {
    return (
        <>
            <h1>{`${username} - `}{children}</h1>
        </>
    );
}

export default Username;