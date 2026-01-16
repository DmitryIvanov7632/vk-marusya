import { Fragment } from "react";
import styles from './UserFriendlyNotice.module.scss';


interface UserFriendlyNoticeProps {
    errorType?: 'base' | 'input' | 'fullscreen',
    message: string,
    onClickMessage?: string,
    onClick?: () => void,
}


export const UserFriendlyNotice = ({ 
    errorType, 
    message, 
    onClickMessage, 
    onClick
} : UserFriendlyNoticeProps) => {

    const Wrapper = errorType === 'base' ? 'div' : Fragment;

    return (
         <Wrapper>
            <p className={styles.notice}>{message}</p>
            {onClick && <button className={styles.refetch} onClick={onClick}>{onClickMessage}</button>}
         </Wrapper>
    )
}