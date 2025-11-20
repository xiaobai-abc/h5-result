import { createRoot } from "react-dom/client";
// import '@ant-design/v5-patch-for-react-19';
import App from "./App.tsx";
import "./styles/tailwind.css";
import "./styles/antd-mobil-cover.css";

// import VConsole from 'vconsole';

// const vConsole = new VConsole();

createRoot(document.getElementById("root")!).render(<App />);
