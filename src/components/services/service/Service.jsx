import styles from './service.module.scss';
import { services } from './../../infos/infos';
import { HashLink } from 'react-router-hash-link';
import React from 'react';

const Service = React.memo(() => {
  return (
    <div className={styles.images}>
      {services.map((service) => (
        <HashLink
          smooth
          scroll={(el) =>
            el.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            })
          }
          to={`/services#${service.id}`}
        >
          <div className={styles.blockContainer}>
            <div
              style={{ backgroundImage: `url(${service.background})` }}
              className={styles.block}
            >
              <div className={styles.titleContainer}>
                <h4 className={styles.serviceTitle}>{service.service}</h4>
              </div>
              <div className={styles.buttonContainer}>
                <button className={styles.serviceButton}>
                  <span className={styles.btnText}>Перейти</span>
                </button>
              </div>
            </div>
          </div>
        </HashLink>
      ))}
    </div>
  );
});

export default Service;
