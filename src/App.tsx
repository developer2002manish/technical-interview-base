import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./auth/PrivateRoute";
import TodoForm from "./components/TodoForm";
import UpdateTodos from "./components/UpdateTodos";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/addtodos"
          element={
            <PrivateRoute>
              <TodoForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/updatetodos/:id"
          element={
            <PrivateRoute>
              <UpdateTodos />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
