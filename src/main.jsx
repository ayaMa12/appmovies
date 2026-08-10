//  هلغي دا عشان لما رفعتو علي الجت هب بحثت ولقيت المشكلة ممكن تكون في 
//  <BrowserRouter basename="/appmovies">
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import App from "./App";
// import "./index.css";
// import { store } from "./services/store";
// import { Provider } from "react-redux";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <BrowserRouter basename="/appmovies">
//     <Provider store={store}>
//       <App />
//     </Provider>
//   </BrowserRouter>
// );
// ========================================================
// لذلك هستخدم دا 
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { store } from "./services/store";
import { Provider } from "react-redux";

ReactDOM.createRoot(document.getElementById("root")).render(
  <HashRouter>
    <Provider store={store}>
      <App />
    </Provider>
  </HashRouter>
);