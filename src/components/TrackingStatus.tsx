import React from "react";

const steps = ["confirmed", "on_the_way", "arrived", "completed"];

const labels = {
  confirmed: "Confirmed",
  on_the_way: "On the way 🚗",
  arrived: "Arrived 📍",
  completed: "Completed ✅",
};

const TrackingStatus = ({ status }: { status: string }) => {
  const currentIndex = steps.indexOf(status);

  return (
    <div className="mt-4 p-4 border rounded-lg bg-gray-50">
      <h3 className="font-semibold mb-3">Service Tracking</h3>

      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step} className="flex-1 text-center">
            <div
              className={`h-8 w-8 mx-auto rounded-full flex items-center justify-center text-sm ${
                index <= currentIndex
                  ? "bg-green-600 text-white"
                  : "bg-gray-300"
              }`}
            >
              {index + 1}
            </div>

            <p className="text-xs mt-2">{labels[step]}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrackingStatus;
