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
}) => {
  console.log();
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
};

ButtonIcon.defaultProps = {
  type: "button",
  onClick: () => {},
};

export default ButtonIcon;

// type ButtonProps = {
//     children: string | JSX.Element;
//     disabled?: boolean;
//     type?: 'button' | 'submit';
//     className?: string;
//     onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
//   };

//   const Button: React.FC<ButtonProps> = ({
//     children,
//     disabled,
//     type,
//     className,
//     onClick,
//   }: ButtonProps): ReactElement => (
//     <button
//       type={type ? 'submit' : 'button'}
//       className={className}
//       disabled={disabled}
//       onClick={onClick}
//     >
//       {children}
//     </button>
//   );

//   Button.defaultProps = {
//     disabled: false,
//     type: 'button',
//     className: 'button button__screen',
//     onClick: () => {},
//   };
//   export default Button;
