import classnames from 'classnames';
import styles from './banner.module.scss';
import { Link } from 'react-router-dom';
import Icon from '../../elements/icon/Icon';
import arrow from './../../assets/animations/arrow-down.lottie';
import { DotLottiePlayer } from '@dotlottie/react-player';
import '@dotlottie/react-player/dist/index.css';
import { HashLink } from 'react-router-hash-link';
import bg from './../../assets/images/bg-3.png';
import React from 'react';
import Title from '../../elements/title/Title';

const Banner = React.memo(() => {
  return (
    <div id='banner' className={styles.bannerWrapper}>
      <div className={classnames(styles.banner)}>
        <div className={styles.titleContainer}>
          <Title variant='main' text='ВЛАСНЕ ВИРОБНИЦТВО' />
          <Title variant='subtitleMain' text='ВСІХ ВИДІВ РЕКЛАМИ' />
          <div className={styles.buttons}>
            <Link className={classnames(styles.linkFirst)} to='/portfolio'>
              <span>Тут можна подивитись </span>{' '}
              <div className={styles.textLink}>
                <span className={styles.underline}> наші роботи</span>
                <div className={styles.arrow}>
                  <DotLottiePlayer src={arrow} autoplay loop />
                </div>
              </div>
            </Link>
            <div className={styles.links}>
              <div className={classnames(styles.link, styles.linkSecond)}>
                <span>(066) 46-799-95</span>
                {/* <div className={styles.iconContainer}>
                  <Icon class={styles.iconTelegram} iconName='telegram' />
                </div> */}
              </div>
            </div>
          </div>
        </div>
        <div className={styles.arrowDown}>
          <HashLink smooth to='#mainServices'>
            <DotLottiePlayer src={arrow} autoplay loop />
          </HashLink>
        </div>
      </div>
      <div className={styles.imgContainerSecond}>
        <img src={bg} alt='block background image' />
      </div>
    </div>
  );
});

export default Banner;
