/* eslint-disable react/jsx-no-comment-textnodes */
import { Steps } from "intro.js-react";
import Joyride from "react-joyride";
import "intro.js/introjs.css";
import React from "react";
import { useNavigate } from "react-router-dom";
import "./UserCheckList.scss";
import { CheckOutlined } from "@ant-design/icons";
import hostedPlayersTutorial from "../../assets/gif/hosted.gif";

const UserCheckList = () => {
  const navigate = useNavigate();

  const [isLoaded, setIsLoaded] = React.useState(false);

  // React.useEffect(() => {
  //     setIsLoaded(true);
  // }, []);

  const tableActionSelector = document.getElementsByClassName("table-actions");

  const stepsAllPlayers = [
    {
      intro:
        'The page "All players" will allow you to view basic information about the user and assign a manager to him',
    },
    {
      element: ".ant-table-row-level-0",
      intro: "Click here to chose and assignt manager to player",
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
    exitOnOverlayClick: true,
    exitOnEsc: true,
    nextLabel: "Next",
    prevLabel: "Prev",
    // skipLabel: 'Skip',
    hidePrev: true,
    doneLabel: "Done",
    overlayOpacity: 0.5,
    overlayColor: "#000",
    showStepNumbers: true,
    keyboardNavigation: true,
    scrollToElement: true,
    helperElementPadding: 10,
    showButtons: true,
    hideNext: false,
  };

  const onExit = () => {
    setEnabled(false);
  };

  const onStart = () => {
    setEnabled(true);
  };

  const checklistHandler = () => {
    setCheclist(!checklist);
  };

  const itemHandler = (e: React.MouseEvent<HTMLLIElement, MouseEvent>) => {
    console.log(e.currentTarget.id);
    console.log(completed);
    //  const { id } = e.currentTarget.id
    // if (completed.includes(e.currentTarget.id.toString())) {
    //   console.log("hey", completed.length);
    //   setCompleted([
    //     ...completed.filter((el: any) => el !== e.currentTarget.id.toString()),
    //   ]);
    //   console.log(completed);
    // } else {
    if (completed.includes(e.currentTarget.id.toString())) {
      return;
    }
    console.log("push", completed.length);
    setCompleted([...completed, e.currentTarget.id]);
    console.log(completed);
    // }

    if (e.currentTarget.id === "1") {
      navigate(`/app/players`, {
        replace: true,
      });
      setTimeout(() => {
        setInitialSteps(stepsAllPlayers);
        setEnabled(true);
        setCheclist(false);
        setIsLoaded(true);
        console.log("TIMER");
      }, 2000);
    }
    if (e.currentTarget.id === "3") {
      navigate(`/app/players-manager`, {
        replace: true,
      });
      setInitialSteps(stepsHosted);
    }
    setEnabled(true);
    setCheclist(false);

    if (e.currentTarget.id === "2" || e.currentTarget.id === "4") {
      setInitialSteps(empty);
      setEnabled(true);
      setCheclist(false);
    }
  };

  return (
    <div className="checklist">
      {isLoaded && (
        <Steps
          enabled={enabled}
          steps={initialSteps}
          // run={enabled}
          initialStep={initialStep}
          onExit={onExit}
          options={options}
          // onBeforeChange = {(nextStepIndex) => { if (nextStepIndex === 1) {const element: HTMLElement = document.querySelector('.anticon anticon-team ant-menu-item-icon') as HTMLElement;
          // element.click(); console.log(nextStepIndex)}}}
        />
      )}

      <div className="beacon" onClick={checklistHandler} role="presentation">
        <div className="label">Get started</div>
        <div className="badge">{4 - completed.length}</div>
      </div>
      <div className={`checklist-main ${checklist && "expanded"}`}>
        <div className="checklist-container">
          <div className="checklist-header">
            <div className="header-content">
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
                      width: `${
                        completed.length ? (completed.length / 4) * 100 : 0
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
          <div className="checklist-footer">footer</div>
        </div>
      </div>
    </div>
  );
};

export default UserCheckList;
