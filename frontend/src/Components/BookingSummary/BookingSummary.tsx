import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const BookingSummary = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/bookings/${id}`)
      .then((res) => res.json())
      .then((data) => setBooking(data));
  }, [id]);

  if (!booking) return <p>Loading...</p>;

  return (
    <div>
      <h2>Booking Confirmed 🎫</h2>

      <p>From: {booking.from}</p>
      <p>To: {booking.to}</p>
      <p>Bus: {booking.bus?.name}</p>
      <p>Seats: {booking.seats.join(", ")}</p>

      <p>Name: {booking.passenger?.name}</p>
      <p>Phone: {booking.passenger?.phone}</p>
      <p>Email: {booking.passenger?.email}</p>
    </div>
  );
};

export default BookingSummary;