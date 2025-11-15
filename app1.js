//Nested Elements
/*  <div id="parent">
 *      <div id="child">
 *         <h1>
 *         </h1>
 *      </div>
 *   </div>
 */
import React from "react";
import ReactDOM from "react-dom/client";
const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    React.createElement("h1", {}, "Hello Meghav"),
    React.createElement("h2", {}, "I am h2")
  )
);
console.log(parent);
const megs = ReactDOM.createRoot(document.getElementById("megs"));
megs.render(parent);
