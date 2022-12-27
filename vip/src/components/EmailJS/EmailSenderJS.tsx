import React from "react";
import { Input } from "antd";
import TextArea from "antd/es/input/TextArea";

const EmailSenderJS = () => {
  const [formState, setFormState] = React.useState({
    name: "",
    email: "",
  });

  const config = {
    // SecureToken: "80539016-04e8-4cd0-b943-1c661fd25f38",
    Host: "smtp.elasticemail.com",
    Port: 2525,
    Username: "sergeyk@tachyon-analytics.com",
    Password: "36D4F6836695ECDC9BECAF8163664ADBEE38",
    To: formState.email,
    From: "sergeyk@tachyon-analytics.com",
    Subject: "This is the subject",
    Body: formState.name,
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState({ ...formState, [event.target.name]: event.target.value });
  };

  const submitHandler = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    if (window.Email) {
      window.Email.send(config).then((message: string) => {
        console.log(message);
      });
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <TextArea
        placeholder="name"
        name="name"
        value={formState.name}
        onChange={handleInputChange}
        rows={8}
      />
      <Input
        placeholder="email"
        name="email"
        value={formState.email}
        onChange={handleInputChange}
      />
      <Input type="submit" value="send email" />
    </form>
  );
};

export default EmailSenderJS;
