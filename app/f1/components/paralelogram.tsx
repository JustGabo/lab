import * as React from "react";

interface ParalelogramProps {
  className?: string;
}

const Paralelogram = ({ className }: ParalelogramProps) => (
  <svg
  className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="100%"
    height="100%"
    fill="none"
    viewBox="0 0 301 168"
  >
    <path fill="none" stroke="#e40000" strokeWidth=".7" d="M152 0h149L159 168H0z"></path>
  </svg>
);

export default Paralelogram;


// import * as React from "react";

// const SvgIcon = (props) => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="301"
//     height="168"
//     fill="none"
//     viewBox="0 0 301 168"
//   >
//     <path fill="#D9D9D9" d="M152 0h149L159 168H0z"></path>
//   </svg>
// );

// export default SvgIcon;

