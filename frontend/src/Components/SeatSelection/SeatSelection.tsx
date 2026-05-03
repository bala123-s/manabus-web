import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import StepIndicator from "../StepIndicator/StepIndicator";
import { useDispatch, useSelector } from "react-redux";
import { setSeats } from "../Store/bookingSlice";
import type { RootState, AppDispatch } from "../Store/store";

const seats = Array.from({ length: 20 }, (_, i) => i + 1);

const SeatSelection = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>(); // ✅ typed dispatch

  const selectedSeats = useSelector(
    (state: RootState) => state.booking.selectedSeats
  );

  const handleSeatClick = (seat: number) => {
    let updatedSeats: number[]; // ✅ FIX type

    if (selectedSeats.includes(seat)) {
      updatedSeats = selectedSeats.filter((s) => s !== seat);
    } else {
      updatedSeats = [...selectedSeats, seat];
    }

    dispatch(setSeats(updatedSeats));
  };

  return (
    <Box>
      <StepIndicator activeStep={2} />

      <Box sx={{ padding: 3 }}>
        <Typography variant="h5">Select Your Seats 💺</Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 2,
            marginTop: 3,
          }}
        >
          {seats.map((seat) => (
            <Button
              key={seat}
              variant={selectedSeats.includes(seat) ? "contained" : "outlined"}
              onClick={() => handleSeatClick(seat)}
            >
              {seat}
            </Button>
          ))}
        </Box>

        <Typography sx={{ marginTop: 2 }}>
          Selected: {selectedSeats.join(", ")}
        </Typography>

        <Button
          variant="contained"
          sx={{ marginTop: 2 }}
          disabled={selectedSeats.length === 0}
          onClick={() => navigate("/passenger")}
        >
          Continue Booking
        </Button>
      </Box>
    </Box>
  );
};

export default SeatSelection;