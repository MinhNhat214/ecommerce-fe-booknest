import React, { useEffect, useState, useRef } from "react";
import { Alert } from "antd";

export default function SubmitAlert({
  open = false,
  type = "info",
  message = "",
  duration = 4000,
  showIcon = true,
  closable = false,
  onClose = () => {},
  reset = () => {},
}) {
  const [visible, setVisible] = useState(open);
  const [remainingSeconds, setRemainingSeconds] = useState(duration / 1000);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (open) {
      setVisible(true);
      setRemainingSeconds(duration / 1000);

      if (duration > 0) {
        const end = Date.now() + duration;

        intervalRef.current = setInterval(() => {
          const remaining = Math.ceil((end - Date.now()) / 1000);
          setRemainingSeconds(Math.max(0, remaining));

          if (remaining <= 0) {
            clearInterval(intervalRef.current);
            setVisible(false);
            onClose();
            reset();
          }
        }, 1000);
      }
    }

    return () => clearInterval(intervalRef.current);
  }, [open]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        minWidth: 300,
      }}
      className="submit-alert"
    >
      <Alert
        type={type}
        message={
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>{message}</span>
            <span style={{ fontSize: 12, color: "#999" }}>({remainingSeconds}s)</span>
          </div>
        }
        showIcon={showIcon}
        closable={closable}
        onClose={() => {
          clearInterval(intervalRef.current);
          setVisible(false);
          onClose();
          reset();
        }}
      />
    </div>
  );
}
