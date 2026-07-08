import { render } from "solid-js/web";

import "./style.css";
import App from "./App";

// biome-ignore lint/style/noNonNullAssertion: #root is defined in index.html
render(() => <App />, document.getElementById("root")!);
