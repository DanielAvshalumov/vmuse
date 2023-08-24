import { FunctionComponent } from "react";
import styles from "./SignUp.module.css";
const SignUp: FunctionComponent = () => {
  return (
    <div className={styles.signUp}>
      <div className={styles.signUp1}>
        <div className={styles.heroBanner}>
          <img
            className={styles.bgGradientImgIcon}
            alt=""
            src="/bggradientimg@2x.png"
          />
          <img
            className={styles.bgGradientImgIcon1}
            alt=""
            src="/bggradientimg1@2x.png"
          />
          <div className={styles.header}>
            <div className={styles.logo} />
            <div className={styles.menu}>
              <div className={styles.generate}>Generate</div>
              <div className={styles.generate}>For Creators</div>
              <div className={styles.generate}>Subscriptions</div>
              <div className={styles.generate}>About</div>
              <div className={styles.generate}>Support</div>
            </div>
            <div className={styles.bttn}>
              <div className={styles.text}>Sign up</div>
            </div>
            <div className={styles.bttn1}>
              <div className={styles.text1}>Sign in</div>
            </div>
            <div className={styles.virtualmuse}>VirtualMuse</div>
          </div>
        </div>
      </div>
      <div className={styles.signUp2}>
        <div className={styles.gettingStartedWithContainer}>
          <p className={styles.getting}>{`Getting `}</p>
          <p className={styles.getting}>{`Started With `}</p>
          <p className={styles.aiCreation}>AI Creation</p>
        </div>
        <div className={styles.englishUk}>English (UK)</div>
        <img
          className={styles.arrowDropDownIcon}
          alt=""
          src="/arrow-drop-down.svg"
        />
        <b className={styles.createAccount}>Create Account</b>
        <div className={styles.rectangleParent}>
          <div className={styles.groupChild} />
          <img
            className={styles.c030bd6bd7ee87ad41485e3c7598ddIcon}
            alt=""
            src="/8c030bd6bd7ee87ad41485e3c7598dd4-1@2x.png"
          />
          <div className={styles.signupWithGoogle}>Signup with Google</div>
        </div>
        <div className={styles.rectangleGroup}>
          <div className={styles.groupChild} />
          <img className={styles.pngegg691} alt="" src="/pngegg-69-1@2x.png" />
          <div className={styles.signupWithFacebook}>Signup with Facebook</div>
        </div>
        <div className={styles.or}>- OR -</div>
        <div className={styles.password}>Password</div>
        <div className={styles.email}>Email</div>
        <div className={styles.fullName}>Full Name</div>
        <div className={styles.alreadyHaveAnContainer}>
          <span>{`Already have an account? `}</span>
          <span className={styles.logIn}>Log In</span>
        </div>
        <img className={styles.signUpChild} alt="" src="/line-1.svg" />
        <img className={styles.signUpItem} alt="" src="/line-1.svg" />
        <img className={styles.signUpInner} alt="" src="/line-1.svg" />
        <div className={styles.rectangleDiv} />
        <div className={styles.createAccount1}>Create Account</div>
        <img className={styles.lockIcon} alt="" src="/lock.svg" />
        <img
          className={styles.heroBannerIcon}
          alt=""
          src="/hero-banner@2x.png"
        />
        <img className={styles.fullIcon} alt="" src="/full.svg" />
      </div>
    </div>
  );
};

export default SignUp;
