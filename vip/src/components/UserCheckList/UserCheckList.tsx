/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable react/jsx-no-comment-textnodes */
import { Steps } from "intro.js-react";
import "intro.js/introjs.css";
import React from "react";
import { useNavigate } from "react-router-dom";
import "./UserCheckList.scss";
import hostedPlayersTutorial from "../../assets/gif/hosted.gif";
import checkIcon from "../../assets/icons/checkIcon.svg";
import hideIcon  from "../../assets/icons/hideBottom.svg";

const UserCheckList = () => {
  const navigate = useNavigate();

  const [isLoaded, setIsLoaded] = React.useState(false);


  const stepsAllPlayers = [
    {
      intro:
        'The page "All players" will allow you to view basic information about the user and assign a manager to him',
    },
    {
      element: ".ant-table-row-level-0",
      intro: "Click here to choose and assignt manager to player",
    },
    {
      element: ".ant-table-selection-column",
      intro:
        "You can also assign a manager to several players at once. for this use this select",
    },
    {
      element: ".ant-table-thead",
      intro:
        "Use these fields to search for a user by their ID and also to sort users",
    },
  ];

  const empty = [
    {
      intro: "hello",
    },
  ];

  const stepsHosted = [
    {
      // eslint-disable-next-line jsx-a11y/media-has-caption
      intro: (
        <img
          src={hostedPlayersTutorial}
          alt="я джифка"
          width="500px"
          height="auto"
        />
      ),
      tooltipClass: "myTooltipClass",
    },
  ];

  const [checklist, setCheclist] = React.useState(false);
  const [completed, setCompleted] = React.useState<any[]>([]);

  // steps and hints
  const [enabled, setEnabled] = React.useState(false);
  const [initialStep, setInitialStep] = React.useState(0);
  const [initialSteps, setInitialSteps] = React.useState<any>(stepsAllPlayers);

  const options = {
    showProgress: true,
    showBullets: true,
    exitOnOverlayClick: false,
    exitOnEsc: true,
    nextLabel: "Next",
    prevLabel: "Prev",
    // skipLabel: 'Skip',
    hidePrev: true,
    doneLabel: "Done",
    overlayOpacity: 0.5,
    overlayColor: "#000",
    // showStepNumbers: true,
    keyboardNavigation: true,
    scrollToElement: true,
    helperElementPadding: 10,
    showButtons: true,
    hideNext: false,
    // hintAnimation: true
  };

  const onExit = () => {
    setEnabled(false);
  };

  const onIntroStart = () => {
    setEnabled(true);
  };

  const checklistHandler = () => {
    setCheclist(!checklist);
  };

  const onChecklistClose = () => {
    setCheclist(false);
  }

  const startIntroEvent = (itemID: string) => {
    if (itemID === "1") {
      navigate(`/app/players`, {
        replace: true,
      });
      setCheclist(false);
      setTimeout(() => {
        setInitialSteps(stepsAllPlayers);
        onIntroStart();
        setIsLoaded(true);
        console.log("TIMER");
      }, 1300);
    }
    if (itemID === "2") {
      setInitialSteps(empty);
      setIsLoaded(true);
      onIntroStart();
      setCheclist(false);
    }
    if (itemID === "3") {
      navigate(`/app/players-manager`, {
        replace: true,
      });
      setInitialSteps(stepsHosted);
      setIsLoaded(true);
      onIntroStart();
      setCheclist(false);
    }
    if (itemID === "4") {
      setInitialSteps(empty);
      setIsLoaded(true);
      onIntroStart();
      setCheclist(false);
    }

  }

  const itemHandler = (e: React.MouseEvent<HTMLLIElement, MouseEvent>) => {
    console.log(e.currentTarget.id);
    console.log(completed);
    if (completed.includes(e.currentTarget.id.toString())) {
      startIntroEvent(e.currentTarget.id)
      return;
    }
    console.log("push", completed.length);
    setCompleted([...completed, e.currentTarget.id]);
    console.log(completed);
    startIntroEvent(e.currentTarget.id)
  };

  return (
    <div className="checklist">
      {isLoaded && (
        <Steps
          enabled={enabled}
          steps={initialSteps}
          initialStep={initialStep}
          onExit={onExit}
          options={options}
        />
      )}

      <div className="beacon" onClick={checklistHandler} role="presentation">
        <img src={checkIcon} alt="checkImg" width="30px" height="30px" style={{ color: "white" }} />
        <div className="label">Get started</div>
        <div className="badge">{4 - completed.length}</div>
      </div>
      <div className={`checklist-main ${checklist && "expanded"}`}>
        <div className="checklist-container">
          <div className="checklist-header">
            <div className="header-content">
              <div className="checklist-hide-btn" ><img src={hideIcon} alt="checkImg" width="25px" height="25px" style={{ color: "white" }} onClick={onChecklistClose} /></div>
              <h2 className="title">
                {" "}
                Hello, i am onboard with progress bar for learning
              </h2>
              <div className="desc">Checklists help people stay on track.</div>
              <div className="progress-container">
                <span className="completed-caption">
                  {completed.length ? (completed.length / 4) * 100 : 0}%
                </span>
                <span className="progress-bar">
                  <span
                    className="progress-bar-complete"
                    style={{
                      width: `${completed.length ? (completed.length / 4) * 100 : 0
                        }%`,
                      backgroundColor: "rgb(92, 92, 255)",
                    }}
                  />
                </span>
              </div>
            </div>
          </div>
          <div className="checklist-body">
            <ul className="items">
              <li
                className={`item ${completed.includes("1") ? "completed" : ""}`}
                onClick={(e) => itemHandler(e)}
                id="1"
                role="presentation"
              >
                <div>
                  <span className="checkmark">
                    {completed.includes("1") && "✓"} <span>1</span>{" "}
                  </span>
                  <p>Basic fields and actions with players</p>
                </div>
              </li>
              <li
                className={`item ${completed?.includes("2") && "completed"}`}
                onClick={(e) => itemHandler(e)}
                id="2"
                role="presentation"
              >
                <div>
                  <span className="checkmark">
                    {completed.includes("2") && "✓"}  <span>2</span>
                  </span>
                  <p>Choose a plan</p>
                </div>
              </li>
              <li
                className={`item ${completed?.includes("3") && "completed"}`}
                onClick={(e) => itemHandler(e)}
                id="3"
                role="presentation"
              >
                <div>
                  <span className="checkmark">
                    {completed.includes("3") && "✓"}  <span>3</span>
                  </span>
                  <p>Hosted players tutorial video</p>
                </div>
              </li>
              <li
                className={`item ${completed?.includes("4") && "completed"}`}
                onClick={(e) => itemHandler(e)}
                id="4"
                role="presentation"
              >
                <div>
                  <span className="checkmark">
                    {completed.includes("4") && "✓"}  <span>4</span>
                  </span>
                  <p>Choose a plan</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="checklist-footer">
            <div className="checklist-reset-btn" role="presentation" onClick={() => {setCompleted([])}} >reset progress</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCheckList;
