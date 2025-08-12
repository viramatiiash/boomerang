import React from 'react';
import Services from '../services/Services';
import Banner from './../banner/Banner';
import styles from './main-services.module.scss';

const MainServices = React.memo(() => {
  return (
    <div className={styles.mainServicesWrapper}>
      <Banner />

      <Services />
    </div>
  );
});

export default MainServices;
