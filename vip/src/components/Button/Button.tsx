/* eslint-disable react/no-unused-prop-types */
import React from "react";

type ButtonIconProps = {
  children: string | JSX.Element;
  className: string;
  type?: "button" | "submit";
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

const ButtonIcon: React.FC<ButtonIconProps> = ({
  onClick,
  children,
  className,
}) => (
  <button type="button" className={className} onClick={onClick}>
    {children}
  </button>
);

ButtonIcon.defaultProps = {
  type: "button",
  onClick: () => {},
};

export default ButtonIcon;
