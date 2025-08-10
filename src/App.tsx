import { BrowserRouter } from "react-router-dom";
import Layout from "./component/Layout";
import { AuthProvider } from "./context/AuthContext";
import MyRoutes from "./routes";
// import "@excalidraw/excalidraw/dist/excalidraw.min.css";
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout> <MyRoutes/></Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;


