import classnames from 'classnames';
import styles from './advantages.module.scss';
import city from './../../assets/animations/city.lottie';
import designer from './../../assets/animations/designer.lottie';
import review from './../../assets/animations/review.lottie';
import arrowDown from './../../assets/animations/arrow-down.lottie';
import { DotLottiePlayer } from '@dotlottie/react-player';
import { HashLink } from 'react-router-hash-link';
import Title from '../../elements/title/Title';

const Advantages = () => {
  return (
    <div className={styles.advantagesWrapper}>
      <div className={classnames(styles.container, styles.advantages)}>
        <Title variant='big' text='НАШІ ПЕРЕВАГИ'/>
        <Title variant='subtitleSmall' text='ЩО ВІДРІЗНЯЄ НАС ВІД ІНШИХ?'/>
        <div className={styles.advantageContainer}>
          <div className={styles.textContainer}>
            <div className={styles.numberContainer}>
              <div className={styles.circle}>
                <span className={styles.number}>1</span>
              </div>
              <h4 className={styles.advantageTitle}>
                Макетування \ візуалізація / брендинг
              </h4>
            </div>
            <p className={styles.text}>
              Розробку лого, дизайн макету, а також візуалізацію реклами на
              будівлі - це все можна замовити віддалено. Наші дизайнери зроблять
              все, щоб результатом ви були задоволені! В офісі при вас, процес
              створення вивіски займе до 30хв вже з підписанням
              договору-накладної!
            </p>
          </div>
          <div className={styles.animationContainer}>
            <DotLottiePlayer src={designer} autoplay loop={false} />
          </div>
        </div>
        <div className={styles.advantageContainer}>
          <div className={styles.animationContainer}>
            <DotLottiePlayer src={city} autoplay loop />
          </div>
          <div className={styles.textContainer}>
            <div className={styles.numberContainer}>
              <div className={styles.circle}>
                <span className={styles.number}>2</span>
              </div>
              <h4 className={styles.advantageTitle}>
                Власне виробництво ВСІХ ВИДІВ РЕКЛАМИ
              </h4>
            </div>
            <p className={styles.text}>
              Розташовані ми в місті Івано-Франківськ. Але ми обслуговоємо всі
              області на західній Україні і не тільки, та навіть закордоном.
              Виготовлення / Доставка / Монтаж
            </p>
          </div>
        </div>
        <div className={styles.advantageContainer}>
          <div className={styles.textContainer}>
            <div className={styles.numberContainer}>
              <div className={styles.circle}>
                <span className={styles.number}>3</span>
              </div>
              <h4 className={styles.advantageTitle}>
                Нам вже 10 років! А це досвід!
              </h4>
            </div>
            <p className={styles.text}>
              Завдяки йому ми робимо якісно, швидко та гарантовано вдало!
              Клієнтів завжди просимо не жаліти часу на приємні відгуки!
            </p>
          </div>
          <div className={styles.animationContainer}>
            <DotLottiePlayer src={review} autoplay loop />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Advantages;
