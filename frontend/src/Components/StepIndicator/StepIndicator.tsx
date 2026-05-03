import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../Store/store";

const steps = ["Search", "Bus", "Seats", "Details", "Confirm"];

const StepIndicator = ({ activeStep }: { activeStep: number }) => {
  const navigate = useNavigate();

  const { from, to, selectedBus, selectedSeats } = useSelector(
    (state: RootState) => state.booking
  );

  // 🔥 Step enable logic
  const isStepEnabled = (index: number) => {
    if (index === 0) return true; // Search always enabled

    if (index === 1) return !!from && !!to; // Bus
    if (index === 2) return !!selectedBus; // Seats
    if (index === 3) return selectedSeats.length > 0; // Details
    if (index === 4) return selectedSeats.length > 0; // Details

    return false;
  };

  const handleStepClick = (index: number) => {
    if (!isStepEnabled(index)) return; // ❌ block if no data

    if (index === 0) navigate("/");
    if (index === 1) navigate("/results");
    if (index === 2) navigate("/seats");
    if (index === 3) navigate("/passenger");
    if (index === 4) navigate("/confirm");
    // if (index === 5) navigate("/passenger");
  };

  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      {steps.map((step, index) => {
        const enabled = isStepEnabled(index);

        return (
          <div
            key={index}
            onClick={() => handleStepClick(index)}
            style={{
              padding: "10px",
              cursor: enabled ? "pointer" : "not-allowed",
              borderBottom:
                index === activeStep
                  ? "3px solid blue"
                  : "1px solid gray",
              opacity: enabled ? 1 : 0.5,
            }}
          >
            {step}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;