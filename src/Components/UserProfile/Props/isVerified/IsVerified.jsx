import styles from './isVerified.module.css';

function IsVerified({ isVerified }) {
    return (
        <>
            {isVerified ? (
                <span>✅</span>
            ) : (
                <span>Не подтвержден</span>
            )}
        </>
    );
}

export default IsVerified;