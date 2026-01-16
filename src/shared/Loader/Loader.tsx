import styles from './Loader.module.scss'

export function Loader() {

  return(
    <div className={styles.wrapper}>
      <div className={styles.spinner}></div>
    </div>
  ) 
};