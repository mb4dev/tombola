import { render } from "preact";
import App from "./App";

import './App.css'

const root = document.getElementById("app");

if (!root) {
    throw new Error("Missing root element");
}

render(<App />, root);