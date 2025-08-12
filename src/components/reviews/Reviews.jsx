import classnames from 'classnames';
import styles from './reviews.module.scss';
import bg from './../../assets/images/bg-3.png';
import { reviews } from './../infos/infos';

// Swiper
import './swiper.scss';
import Icon from '../../elements/icon/Icon';

// ClassNames
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/scss/navigation';
import 'swiper/scss/pagination';
import React from 'react';
import Title from '../../elements/title/Title';

const Reviews = React.memo(() => {
  return (
    <div id='reviews' className={styles.reviewsWrapper}>
      <div className={styles.reviewsContainer}>
        <div className={styles.imgContainer}>
          <img src={bg} alt='block background image' />
        </div>
        <div className={classnames(styles.container, styles.reviews)}>
          <Title variant='big' text='ВІДГУКИ'/>
          <Title variant='subtitleSmall' text='НАШІ КЛІЄНТИ ПИШУТЬ ПРО НАС:'/>
          <div className={styles.slider}>
            <Swiper
              install
              Swiper
              modules={[Navigation, Pagination, A11y, Autoplay]}
              spaceBetween={50}
              slidesPerView={2}
              breakpoints={{
                1400: {
                  slidesPerView: 2,
                },
                320: {
                  slidesPerView: 1,
                }
              }}
              speed={500}
              loop={true}
              autoplay={true}
              navigation
              className='reviews'
            >
              {reviews.map((review, index) => (
                <SwiperSlide className={styles.swiperSlide}>
                  <div key={`li-${index}`} className={styles.slide}>
                    <div className={styles.stars}>
                      <div className={styles.iconContainer}>
                        <Icon iconName='star' />
                      </div>
                      <div className={styles.iconContainer}>
                        <Icon iconName='star' />
                      </div>
                      <div className={styles.iconContainer}>
                        <Icon iconName='star' />
                      </div>
                      <div className={styles.iconContainer}>
                        <Icon iconName='star' />
                      </div>
                      <div className={styles.iconContainer}>
                        <Icon iconName='star' />
                      </div>
                    </div>
                    <div className={styles.text}>{review.text}</div>
                    <div className={styles.name}>{review.name}</div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
        <div className={styles.imgContainerSecond}>
          <img src={bg} alt='block background image' />
        </div>
      </div>
    </div>
  );
});

export default Reviews;
