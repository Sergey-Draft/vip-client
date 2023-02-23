import React from "react";

const EscapeApp = () => {
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.location.replace("https://acrm.vip");
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  return <h2> You are not registred! Will redirect in 3 seconds...</h2>;
}
export default EscapeApp;
