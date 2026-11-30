import { createRoot } from "react-dom/client";
import "./index.css";
const root=createRoot(document.getElementById("root")!);
if(import.meta.env.VITE_DESIGN_PREVIEW==="1"){
 import("./DesignPreview").then(({default:Preview})=>root.render(<Preview/>));
}else{
 import("./App").then(({default:App})=>root.render(<App/>));
}
