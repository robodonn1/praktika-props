import Avatar from './Props/Avatar/Avatar';
import Email from './Props/Email/Email';
import IsVerified from './Props/isVerified/isVerified';
import Username from './Props/Username/Username';
import styles from './UserProfile.module.css';

function UserProfile({ avatar, username, isVerified, email }) {
    return (
        <>
            <div className={styles.profile}>
                <Avatar imgUrl={avatar} />
                <div className={styles.info}>
                    <Username username={username}>
                        <IsVerified isVerified={isVerified}/>
                    </Username>
                    <Email email={email} />
                </div>
            </div>
        </>
    );
}

export default UserProfile;