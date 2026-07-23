import {BrowserRouter,Route,Routes} from "react-router"
import ViewPost from "./pages/ViewPost"
import CreatePost from "./pages/CreatePost"
function App(){
  return (
    <BrowserRouter>
<Routes>
  <Route path='/' element={<CreatePost></CreatePost>}></Route>
  <Route path="/View" element={<ViewPost></ViewPost>}></Route>
</Routes>
    </BrowserRouter>
  )
}
export default  App