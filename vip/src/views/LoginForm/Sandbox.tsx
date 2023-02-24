import React from "react";
import "./LoginForm.scss";
import { useMatch, useNavigate} from "react-router-dom";
import loginAPI from "../../api/loginApi";
import { setAuthToken } from "../../configs/axiosConfigDefault";
import Spinner from "../../components/Spinner/Spinner";

const Sandbox: React.FC = () => {
  const navigate = useNavigate();
  const routeMatch = useMatch("/app/sandbox");
  const [loading, setLoading] = React.useState(false);
  console.log('routeMatch', routeMatch);

  function setJwtTokenToStorage(token: any) {
    localStorage.setItem("jwt", token);
  }

  const onFinish = (values: any) => {
    setLoading(true);
    localStorage.setItem("acrm-vip-user", JSON.stringify(values.username));
    localStorage.setItem(
      "acrm-vip-user-password",
      JSON.stringify(values.password)
    );

    const loginPayload = new FormData();
    loginPayload.append("username", values.username);
    loginPayload.append("password", values.password);

    loginAPI
      .AuthMe(loginPayload)
      .then((response: any) => {
        const token = response.data.access_token;
        setJwtTokenToStorage(token);
        setAuthToken(token);
        setLoading(false)
        navigate("/app");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  React.useEffect(() => {
    if (routeMatch) {
      onFinish({ username: "pilot", password: "pilot_user" });
    }
  }, []);

   return ( <div style={{height: "100%", width:"100%" }} >
    {loading && <Spinner /> }
   </div>

   )
   
      
};

export default Sandbox;
