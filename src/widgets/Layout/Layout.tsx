import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { Header } from "../Header/Header";
import { Footer } from "../../shared/Footer/Footer";
import { removeError } from "../../store/slices/ServerErrorSlice";
import { ServerErrorMessage } from "../../shared/ServerErrorMessage";
import { RootState } from "../../store/store";

export const Layout = () => {
  const errors = useSelector((state: RootState) => state.ServerErrorSlice.errors);
  const dispatch = useDispatch();

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    errors.forEach((error) => {
      const timer = setTimeout(() => {
        dispatch(removeError(error.id));
      }, 30_000);
      timers.push(timer);
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [errors, dispatch]);

  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
      <Footer />
      {errors.length > 0 && (
        <div className="errors">
          {errors.map((error) => (
            <ServerErrorMessage
              key={error.id}
              error={error.error}
              onClose={() => dispatch(removeError(error.id))}
            />
          ))}
        </div>
      )}
    </>
  );
};