import { Box, TextField, Button, Typography } from "@mui/material";
import StepIndicator from "../StepIndicator/StepIndicator";
import { useDispatch, useSelector } from "react-redux";
import { setPassenger } from "../Store/bookingSlice";
import type { RootState, AppDispatch } from "../Store/store";
import { useNavigate } from "react-router-dom";

const PassengerDetails = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const passenger = useSelector(
    (state: RootState) => state.booking.passenger
  );
  const booking = useSelector((state: RootState) => state.booking);

  const handleChange = (field: string, value: string) => {
    dispatch(
      setPassenger({
        ...passenger,
        [field]: value,
      })
    );
  };

  const handleBooking = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: booking.from,
          to: booking.to,
          bus: booking.selectedBus,
          seats: booking.selectedSeats,
          passenger: booking.passenger,
        }),
      });

      const data = await res.json();

      // 🔥 bookingId use cheyyi
      navigate(`/confirm/${data._id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      <StepIndicator activeStep={3} />

      <Box sx={{ padding: 3 }}>
        <Typography variant="h5">Passenger Details 👤</Typography>

        <TextField
          fullWidth
          label="Name"
          margin="normal"
          value={passenger.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />

        <TextField
          fullWidth
          label="Phone"
          margin="normal"
          value={passenger.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
        />

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={passenger.email || ""}
          onChange={(e) => handleChange("email", e.target.value)}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ marginTop: 2 }}
          onClick={handleBooking}
          disabled={!passenger.name || !passenger.phone}
        >
          Confirm Booking
        </Button>
      </Box>
    </Box>
  );
};

export default PassengerDetails;