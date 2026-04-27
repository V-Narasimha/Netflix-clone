import ReactDOM from "react-dom/client"
import App from "./App"
import {BrowserRouter,Route,Routes,routes} from "react-router-dom"
import Header from "./Header"
import "./index.css"
import Home from "./success"
const root=ReactDOM.createRoot(document.getElementById  ("root"))
root.render(
  <div>
    <BrowserRouter>
      <Header></Header>
    <Routes>
       <Route path="/" element={<App/>}></Route>
       <Route path="/success" element={<Home/>}></Route>

    </Routes>
    </BrowserRouter>
  </div>
)