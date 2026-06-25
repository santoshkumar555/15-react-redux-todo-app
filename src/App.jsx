import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TodoPage from "./pages/TodoPage";

export default function App() {
    return (
        <>
            <TodoPage />
            <ToastContainer
                position="top-right"
                autoClose={2200}
                hideProgressBar={false}
            />
        </>
    );
}
