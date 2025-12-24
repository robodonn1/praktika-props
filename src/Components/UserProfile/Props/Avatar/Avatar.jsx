import styles from './Avatar.module.css';

function Avatar({ imgUrl }) {
    return (
        <>
            <img src={imgUrl} alt="" />
        </>
    );
}

export default Avatar