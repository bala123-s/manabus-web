import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCities } from "../Store/citySlice";
import type { AppDispatch, RootState } from "../Store/store";


const SearchInputs = ({ onSearchData }: any) => {
  const dispatch = useDispatch<AppDispatch>();

  const { cities, loading } = useSelector(
    (state: RootState) => state.city
  );

  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    passengers: "",
  });

  useEffect(() => {
    dispatch(fetchCities());
  }, [dispatch]);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    onSearchData(form);
  };

  return (
    <div className="inputs-grid">
      {/* FROM */}
      <select name="from" className="input" onChange={handleChange}>
        <option value="">From</option>
        {cities.map((item) => (
          <option key={item._id} value={item.city}>
            {item.city}
          </option>
        ))}
      </select>

      {/* TO */}
      <select name="to" className="input" onChange={handleChange}>
        <option value="">To</option>
        {cities.map((item) => (
          <option key={item._id} value={item.city}>
            {item.city}
          </option>
        ))}
      </select>

      <input type="date" name="date" onChange={handleChange} />
      <input
        type="number"
        name="passengers"
        placeholder="Passengers"
        onChange={handleChange}
      />

      <button onClick={handleSearch}>
        {loading ? "Loading..." : "Search Buses →"}
      </button>
    </div>
  );
};

export default SearchInputs;