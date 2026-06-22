import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Counter from "./pages/Counter";
import Todo from "./pages/Todo";
import Profile from "./pages/Profile";
import Product from "./pages/Product";
import Comment from "./pages/Comment";
import Weather from "./pages/Weather";
import ButtonPage from "./pages/Button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router basename="/f8-zoom-day-35/">
      <Navigation />
      <main className="content-body">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/counter" element={<Counter />}></Route>
          <Route path="/todo" element={<Todo />}></Route>
          <Route path="/profile" element={<Profile />}></Route>
          <Route path="/products" element={<Product />}></Route>
          <Route path="/comments" element={<Comment />}></Route>
          <Route path="/weather" element={<Weather />}></Route>
          <Route path="/buttons" element={<ButtonPage />}></Route>
        </Routes>
      </main>
    </Router>
  );
}

export default App;
