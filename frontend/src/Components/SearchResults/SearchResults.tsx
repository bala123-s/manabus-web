import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import StepIndicator from "../StepIndicator/StepIndicator";
import { setBus } from "../Store/bookingSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../Store/store";

const buses = [
  {
    id: 1,
    name: "VRL Travels",
    time: "9:00 PM",
    price: 850,
  },
  {
    id: 2,
    name: "Orange Travels",
    time: "10:30 PM",
    price: 900,
  },
];

const SearchResults = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const selectedBus = useSelector(
    (state: RootState) => state.booking.selectedBus,
  );

  return (
    <Box sx={{ padding: 3 }}>
      <StepIndicator activeStep={1} />
      <Typography variant="h5" gutterBottom>
        Available Buses 🚌
      </Typography>

      {buses.map((bus) => (
        <Card
          key={bus.id}
          sx={{
            marginBottom: 2,
            border:
              selectedBus?.id === bus.id ? "2px solid blue" : "1px solid #ccc",
          }}
        >
          <CardContent>
            <Typography variant="h6">{bus.name}</Typography>
            <Typography>Departure: {bus.time}</Typography>
            <Typography>Price: ₹{bus.price}</Typography>

            <Button
              variant="contained"
              sx={{ marginTop: 1 }}
              onClick={() => {
                dispatch(setBus(bus));
                navigate("/seats");
              }}
            >
              Select Seat
            </Button>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default SearchResults;
