import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import ChooseImage1 from '../../assets/images/experto/professionnel.webp';
import CounterUp from '../../lib/CounterUp';

const progressData = [
  { value: 100, percent: 6, title: "Cabinets de la holding" },
  { value: 100, percent: 3, title: "Domaines d’activité" },
];

const tabData = {
  about: {
    title: "À propos",
    content: "Une holding de cabinets à taille humaine, disponible et proche de ses clients. Découvrez nos activités d’audit, de conseil et de formation.",
  },
  mission: {
    title: "Notre mission",
    content: "Mission provisoire : réunir des expertises complémentaires pour accompagner les organisations et le développement professionnel. À valider par la holding.",
  },
  vision: {
    title: "Notre vision",
    content: "Vision provisoire : créer des liens durables entre expertise professionnelle et développement des compétences. À valider par la holding.",
  },
};

function ProgressBlock({ item, progress }) {
  return (
    <div className="choose-block">
      <div className="pie-graph me-3">
        <div className="graph-outer">
          <CircularProgressbar
            value={progress}
            styles={buildStyles({
              pathColor: "#000",
              textColor: "#000",
              trailColor: "#ffffff33",
              strokeLinecap: "butt",
              textSize: "24px",
              pathTransitionDuration: 1.4,
            })}
          />
        </div>
        <i className="fa-solid icon fa-arrow-up-right"></i>
      </div>
      <div className="content-box">
        <div className="inner-text count-box">
          <span className="count-text">
            <CounterUp end={item.percent} />
          </span>
        </div>
        <h5 className="title">{item.title}</h5>
      </div>
    </div>
  );
}

ProgressBlock.propTypes = {
  item: PropTypes.object.isRequired,
  progress: PropTypes.number.isRequired,
};

function Choose() {
  const [activeTab, setActiveTab] = useState("about");
  const [progress, setProgress] = useState(progressData.map(() => 0));

  useEffect(() => {
    const timeout = setTimeout(() => {
      setProgress(progressData.map((item) => item.value));
    }, 300);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="choose-section pt-120 pb-120">
      <div className="container">
        <div className="row g-4 align-items-center">
          {/* Left Column */}
          <div className="col-xl-6 content-column">
            <div className="inner-column">
              <div className="sec-title mb-30">
                <h6 className="sub-title wow fadeInUp">Mission et vision</h6>
                <h2 className="title wow splt-txt" data-splitting>
                  Réunir nos expertises pour accompagner vos projets.
                </h2>
              </div>
              <div className="choose-tab">
                <ul className="nav nav-tabs" role="tablist">
                  {Object.keys(tabData).map((key) => (
                    <li className="nav-item" role="presentation" key={key}>
                      <button
                        className={`nav-link ${activeTab === key ? "active" : ""}`}
                        onClick={() => setActiveTab(key)}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === key}
                      >
                        {tabData[key].title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tab-content mt-30">
                <div className="tab-pane fade show active">
                  <div className="content-box">
                    <p className="text">{tabData[activeTab].content}</p>
                    <div className="list mt-30 mb-50 d-flex flex-wrap gap-4">
                      <ul className="list-unstyled">
                        <li><i className="fa-solid fa-check"></i> Activités d’audit</li>
                        <li><i className="fa-solid fa-check"></i> Conseil aux entreprises</li>
                      </ul>
                      <ul className="list-unstyled">
                        <li><i className="fa-solid fa-check"></i> Formation professionnelle</li>
                        <li><i className="fa-solid fa-check"></i> Programmes de certification</li>
                      </ul>
                    </div>
                    <Link to="/qui-sommes-nous" className="btn-two">En savoir plus</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-xl-6 image-column">
            <div className="inner-column position-relative">
              <figure className="image temporary-image-frame">
                <span className="temporary-image-label">Image temporaire</span>
                <img className="wow" src={ChooseImage1} alt="Choose Us" loading="lazy" />
                <div className="outer-box d-flex flex-wrap gap-4 mt-4">
                  {progressData.map((item, index) => (
                    <ProgressBlock key={index} item={item} progress={progress[index]} />
                  ))}
                </div>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Choose;