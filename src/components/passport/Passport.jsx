import classnames from 'classnames';
import styles from './passport.module.scss';
import arrowWhite from './../../assets/animations/arrow-white.lottie';
import bg from './../../assets/images/bg-3.png';
import { DotLottiePlayer } from '@dotlottie/react-player';
import { HashLink } from 'react-router-hash-link';
import React from 'react';
import Title from '../../elements/title/Title';

const Passport = React.memo(() => {
  return (
    <div id='passport' className={styles.passportWrapper}>
      <div className={styles.imgContainer}>
        <img src={bg} alt='block background image' />
      </div>
      <div className={classnames(styles.container, styles.passport)}>
        <Title variant='big' text='ПАСПОРТ ВИВІСКИ (ПОГОДЖЕННЯ ВИВІСКИ)' />
        <HashLink smooth to='/passport#top' className={styles.link}>
          <h3 className={styles.subtitle}>Перейти</h3>
          <div className={styles.animation}>
            {/* <Lottie animationData={arrowWhite} /> */}
            <DotLottiePlayer src={arrowWhite} autoplay loop />
          </div>
        </HashLink>
      </div>
      <div className={styles.imgContainerSecond}>
        <img src={bg} alt='block background image' />
      </div>
    </div>
  );
});

export default Passport;
