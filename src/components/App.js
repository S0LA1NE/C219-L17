import { Routes, Route } from "react-router-dom";

import Home from "./Home.js";
import Categories from "./Categories.js";
import About from "./About.js";
import Header from "./Header.js";
import Category from "./Category.js";
import Session from "./Session.js";
import Register from "./Register.js";
import Confirmation from "./Confirmation.js";

function App() {
  return (
    <div className="app">
      <Header/>
      <Routes>
        {/* <Route path="/" element={<h1>Hello</h1>} />: means at main page, show h1 "Hello" element */}
        {/* <Home /> refers to Home.js, remember to import !!! */}
        {/* Route path="*" refers to non-existent path */}
        {/* Route path=":parameterName" dynamically shows each route in element */}
        {/* Route index... shares path of parent and renders by default at parent route's URL */}
        <Route path="/" element={<Home title="Welcome to Red30 Tech"/>} />
        <Route path="categories" element={<Categories/>}>
          <Route path=":catId" element={<Category />} >
            <Route path=":sessionId" element={<Session/>} />
          </Route>
          <Route index element={<h3>Select a category from above</h3>} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="register" element={<Register/>} />
        <Route path="confirmed" element={<Confirmation/>} />
        <Route path="*" element={<h1 className="not-found">Page Not Found</h1>} />
      </Routes>

      <footer className="container">
        &copy;2022 | <a href="https://red30tech.com/">Red30 Tech</a>
      </footer>
    </div>
  );
}

export default App;
