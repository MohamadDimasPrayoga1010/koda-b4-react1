import React from "react";

const ButtonMin = (props) => {
  return (
    <button
      onClick={props.onClick}
      className="px-7 py-2  rounded-sm text-3xl bg-[#34656D] text-teal-50"
    >
      -
    </button>
  );
};

export default ButtonMin;
