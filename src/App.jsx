import { Routes,Route } from "react-router-dom"
import Admin from "./components/Admin/Admin"
import Home from "./components/Home/Home"

function App (){
  const routes = [
    {item: <Admin/>, path: "/Admin"},
    {item: <Home/>, path: "/"}

  ]
  return <div className="APP">
    <Routes>
      {routes.map((el) => (
        <Route path={el.path} element={el.item}/>
      ))}
    </Routes>
  </div>

}

export default App