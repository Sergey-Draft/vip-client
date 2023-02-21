/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useContext, useState } from "react";
import "./MainPage.scss";
import logoTachyon from "../../assets/img/tachyon.png";
import firstBg from "../../assets/img/first.png";
import whiteWaves from "../../assets/img/white-wave.png";
import greyBg from "../../assets/img/gr-bg.png";
import freeIcon from "../../assets/icons/free.png";
import starIcon from "../../assets/icons/star-outline.png";
import corporate from "../../assets/icons/corporate.png";
import mySql from "../../assets/icons/MySQL.png";
import oracle from "../../assets/icons/Oracle.png";
import postgres from "../../assets/icons/Postgres.png";
import restApi from "../../assets/icons/rest-api.png";
import amazon from "../../assets/icons/Amazon.png";
import telegram from "../../assets/icons/Telegram-icon.png";
import bigQuery from "../../assets/icons/BigQuery.png";
import clickHouse from "../../assets/icons/clickhouse.png";
import mailchimp from "../../assets/icons/mailchimp.webp";
import intercom from "../../assets/icons/intercom.webp";
import jivosite from "../../assets/icons/jivosite.jpg";
import googleDataProc from "../../assets/icons/Google-Data-Proc.png";
import googleCloudStackdriver from "../../assets/icons/Google-Cloud-Stackdriver.png";
import pagerDuty from "../../assets/icons/PagerDuty.png";
import mongoDB from "../../assets/icons/MongoDB.png";
import { Context } from "../../helpers/Context";

const MainPage = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isOpenLogin, setIsOpenlogin] = useState(true);

  const { setContext } = useContext(Context);
  const { context } = React.useContext(Context);

  const handleButtonClick = () => {
    setIsOpen(false);
    localStorage.setItem("description", JSON.stringify("showApp"));
    localStorage.setItem("buttonClick", JSON.stringify("tryForFree"));

    setContext({ ...context, isLandingHide: true });
  };

  const handleLoginClick = () => {
    setIsOpen(false);
    setIsOpenlogin(true);
    localStorage.setItem("description", JSON.stringify("showApp"));
    setContext({ ...context, isLandingHide: true });
  };

  return (
    <>
      <div className="container">
        <header className="header">
          <img src={logoTachyon} alt="logo-tachyon" />
          <div className="nav-bar">
            <a href="#">
              <div>Contacts</div>
            </a>
            <button className="button button__login" onClick={handleLoginClick}>
              Login
            </button>
            <button className="button button__cta" onClick={handleButtonClick}>
              Take a look
              {/* <a href="#">Try for free</a> */}
            </button>
          </div>
        </header>
        <section className="about">
          <div className="about__text">
            Bring trully personalized hosting experience to your casino. Get
            more value from your VIP players.
          </div>
          <img src={firstBg} alt="bg" />
        </section>
      </div>
      <div className="waves">
        <img src={whiteWaves} alt="waves" />
      </div>
      <section className="how-use">
        <div className="container">
          <h2 className="title title__how-use">
            How exactly to use to get the result?
          </h2>
          <div className="wrapper">
            <div className="description description__how-use">
              VIP hosts are casino employees who work with the most profitable
              audience. AI model detects outliers from casino players, and
              suggests them to be added to the personalized hosting program VIP
              hosts recieve guidence and insights from AI system, and focus on
              the most important. AI suggests players who are likely to churn
              or, instead, likely to make a huge deposit Players get
              personalized treatment and attention At the end of the day, more
              players get into a higher mothly ARPU grade.
            </div>
            <table className="table__landing">
              <thead>
                <tr className="tr__landing">
                  <th className="th__landing">Month</th>
                  <th className="th__landing">$100 .. $300</th>
                  <th className="th__landing">$300 .. $1000</th>
                  <th className="th__landing">$1000 .. $3000</th>
                  <th className="th__landing">$3000+</th>
                </tr>
              </thead>
              <tbody>
                <tr className="tr__landing">
                  <td className="td__landing">January</td>
                  <td className="td__landing_cell">300</td>
                  <td className="td__landing_cell">32</td>
                  <td className="td__landing_cell">4</td>
                  <td className="td__landing_cell">0</td>
                </tr>
                <tr className="tr__landing">
                  <td className="td__landing">February</td>
                  <td className="td__landing_cell">290</td>
                  <td className="td__landing_cell">38</td>
                  <td className="td__landing_cell">9</td>
                  <td className="td__landing_cell">1</td>
                </tr>
                <tr className="tr__landing">
                  <td className="td__landing">March</td>
                  <td className="td__landing_cell">310</td>
                  <td className="td__landing_cell">50</td>
                  <td className="td__landing_cell">12</td>
                  <td className="td__landing_cell">4</td>
                </tr>
                <tr className="tr__landing">
                  <td className="td__landing">April</td>
                  <td className="td__landing_cell">304</td>
                  <td className="td__landing_cell">55</td>
                  <td className="td__landing_cell">15</td>
                  <td className="td__landing_cell">6</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="description description__how-use_after">
            With the help of analysis, you can track the increase in revenue
            from customers, and reduce customer churn. Lorem ipsum dolor sit
            amet consectetur adipisicing elit. Nobis sint, animi sequi tempora
            architecto repudiandae dolore quam debitis incidunt culpa deleniti
            nemo, nam molestias. Doloremque fugiat eos cum in deserunt!
          </div>
        </div>
      </section>
      <div className="waves-second">
        <img src={greyBg} alt="waves" />
      </div>
      <section className="integration">
        <div className="container">
          <h2 className="title title__integration">Your integrations</h2>
          <div className="description description__integration">
            The integration of our product with databases and instant messengers
            makes it convenient to use and personalizes your work.
          </div>
          <div className="integration__icons">
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={telegram} alt="Telegram" />
                <span>Telegram</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={bigQuery} alt="BigQuery" />
                <span>BigQuery</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={clickHouse} alt="clickHouse" />
                <span>ClickHouse</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={mailchimp} alt="Mailchimp" />
                <span>Mailchimp</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={intercom} alt="intercomi" />
                <span>Intercom</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={mySql} alt="MySQL" />
                <span>MySQL</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={oracle} alt="Oracle" />
                <span>Oracle</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={amazon} alt="Amazon Athena" />
                <span>Amazon Athena</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={postgres} alt="PostgreSQL" />
                <span>PostgreSQL</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={restApi} alt="rest-api" />
                <span>REST API</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={jivosite} alt="jivosite" />
                <span>Jivosite</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={googleDataProc} alt="Google-data-proc" />
                <span>Google Data Proc</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img
                  src={googleCloudStackdriver}
                  alt="Google-Cloud-Stackdriver"
                />
                <span>Google Cloud Stackdriver</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={pagerDuty} alt="pagerDuty" />
                <span>PagerDuty</span>
              </div>
            </div>
            <div className="integration__icons__card">
              <div className="integration__icons__card__wrap">
                <img src={mongoDB} alt="mongoDB" />
                <span>MongoDB</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="tariff">
        <div className="container">
          <h2 className="title">Pricing</h2>
          <div className="wrapper wrapper__card">
            <div className="card">
              <div className="card__header">
                <h3 className="card__subtitle">Free plan</h3>
                <img className="card__icon" src={freeIcon} alt="icon free" />
              </div>
              <div className="card__description">
                <ul>
                  <li>All the database connectors</li>
                  <li>All the tools</li>
                  <li>1 host</li>
                  <li>Up to 50 hosted players</li>
                </ul>
              </div>
            </div>
            <div className="card">
              <div className="card__header">
                <h3 className="card__subtitle">Basic plan, $99 / mo</h3>
                <img className="card__icon" src={starIcon} alt="icon basic" />
              </div>
              <div className="card__description">
                <ul>
                  <li>Everything from the free plan</li>
                  <li>Unlimited # of hosted players</li>
                  <li>Assistance with integration</li>
                  <li>5/8 support</li>
                </ul>
              </div>
            </div>
            <div className="card">
              <div className="card__header">
                <h3 className="card__subtitle">Corporate plan</h3>
                <img
                  className="card__icon"
                  src={corporate}
                  alt="icon corporate"
                />
              </div>
              <div className="card__description">
                <ul>
                  <li>Everything from the basic plan</li>
                  <li>Unlimited hosts</li>
                  <li>24/7 support</li>
                  <li>Personalized analytics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="footer">
        <div className="container">
          <div className="wrapper wrapper__footer">
            <img src={logoTachyon} alt="logo-tachyon" />
            <div className="footer__nav">
              <ul>
                <li>
                  <a href="#">Contacts</a>
                </li>
                <li>
                  Questions? <a href="philipa@vip-nexus.com"> Write us. </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MainPage;
