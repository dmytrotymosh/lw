import ArticleList from "./components/PostList/PostList";
import CategoryList from "./components/CategoryList/CategoryList";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import MainLayout from "./layouts/MainLayout/MainLayout";
import FeedPage from "./pages/FeedPage/FeedPage";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import CategoryPage from "./pages/CategoryPage/CategoryPage";
import PostPage from "./pages/PostPage/PostPage";

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <LoginPage />
        }
      >
      </Route>
      <Route
        path="/register"
        element={
          <RegisterPage />
        }
      >
      </Route>
      <Route
        element={
          <MainLayout />
        }
      >
        <Route
          path="/feed"
          element={
            <FeedPage />
          }
        />
        <Route
          path="/profile"
          element={
            <ProfilePage />
          }
        />
        <Route
          path="/categories"
          element={
            <CategoryPage />
          }
        />
        <Route
          path="/post/:id"
          element={<PostPage />}
        />
      </Route>
    </Routes>
  );
}

export default App;
