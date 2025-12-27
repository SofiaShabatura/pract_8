import { useEffect, useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import "./wrapper.css";
import { Header } from "../header.component/header.component";
import { Footer } from "../footer.component/footer.component";
import { Loader } from "../loader.component/loader.component";

export const AuthorizedWrapper = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/");
    }
  }, []);

  return (
    <div className="wrapper">
      <Outlet />
    </div>
  );
};

export const NonAuthorizedWrapper = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      setIsLoaded(true);
    }
  }, []);

  return (
    <>
      <Header />
      <Loader isLoaded={isLoaded} />
      {isLoaded && (
        <div className="min-height">
          <Outlet />
        </div>
      )}
      <Footer />
    </>
  );
};
