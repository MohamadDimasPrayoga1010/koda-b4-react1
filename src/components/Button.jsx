import React from "react";

const Button = (props) => {
  return (
    <button
      onClick={props.onClick}
      className="px-7 py-2  rounded-sm text-3xl bg-[#34656D] text-teal-50"
    >
      {props.operator}
    </button>
  );
};

export default Button;
