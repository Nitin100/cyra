import { Toaster, toast } from "react-hot-toast";
const gold = "hsl(48.61deg 72.57% 42.44%)";

export const ToastMessage = () => {
  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      toastOptions={{
        style: {
          borderRadius: "0.75rem", 
          padding: "12px 16px",
          color: `${gold}`, 
          background: "#0f0f0f", 
          border: `1px solid ${gold}`, 
        },
      }}
    />
  );
};

export const showToast = (
  message: string,
  type: "success" | "error" = "success"
) => {
  if (type === "success") {
    toast.success(message, {
      duration: 5000,
      style: {
        color: `${gold}`, 
        background: "#0f0f0f",
        border: `1px solid ${gold}`,
      },
    });
  } else {
    toast.error(message, {
      duration: 5000,
      style: {
        color: "#FFD700", 
        background: "#111", 
        border: "1px solid rgba(255, 50, 50, 0.6)", 
        boxShadow: "0 0 12px rgba(255, 50, 50, 0.4)", 
      },
    });
  }
};
