import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./Components/HomePage/HomePage";
import SearchResults from "./Components/SearchResults/SearchResults";
import SeatSelection from "./Components/SeatSelection/SeatSelection";
import PassengerDetails from "./Components/PassengerDetails/PassengerDetails";
import BookingSummary from "./Components/BookingSummary/BookingSummary";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/results" element={<SearchResults />} />
        <Route path="/seats" element={<SeatSelection />} />
        <Route path="/passenger" element={<PassengerDetails />} />
        <Route path="/confirm" element={<BookingSummary />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;