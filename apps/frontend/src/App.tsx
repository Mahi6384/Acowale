import { BrowserRouter, Routes, Route } from "react-router-dom";
import FeedbackForm from "./FeedbackForm";
import Dashboard from "./Dashboard";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<FeedbackForm />} />
                <Route path="/admin" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
