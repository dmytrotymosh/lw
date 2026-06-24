import { Outlet } from "react-router-dom";
import NavigationBar from "../../components/NavigationBar/NavigationBar";
import './MainLayout.css';

function MainLayout() {
  return (
    <>
    <div className="container">
      <NavigationBar />
      <main>
        <Outlet />
      </main>
    </div>
    </>
  )
}

export default MainLayout;