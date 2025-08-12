import classnames from 'classnames';
import styles from './services.module.scss';
import Service from './service/Service';
import arrowDown from './../../assets/animations/arrow-down.lottie';
import { HashLink } from 'react-router-hash-link';
import { DotLottiePlayer } from '@dotlottie/react-player';
import bg from './../../assets/images/bg-3.png';
import React from 'react';
import Title from '../../elements/title/Title';

const Services = React.memo(() => {
  return (
    <div id='mainServices' className={styles.servicesWrapper}>
      <div className={styles.imgContainer}>
        <img src={bg} alt='block background image' />
      </div>
      <div className={classnames(styles.container, styles.services)}>
        <Title variant='big' text='НАШІ ПОСЛУГИ' />
        <div className={styles.serviceContainer}>
          <Service />
        </div>
        <HashLink smooth to='#steps' className={styles.arrow}>
          <DotLottiePlayer src={arrowDown} autoplay loop />
        </HashLink>
      </div>
    </div>
  );
});

export default Services;
