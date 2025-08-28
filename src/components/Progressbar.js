import * as React from "react";
import PropTypes from "prop-types";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Button, TextField } from "@mui/material";

function LinearProgressWithLabel(props) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
      <Box sx={{ width: "100%", mr: 1 }}>
        <LinearProgress
          variant="determinate"
          {...props}
          sx={{
            "&.MuiLinearProgress-root": {
              height: "22px",
            },
          }}
        />
      </Box>
      <Box sx={{ minWidth: 35 }}>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {`${Math.round(props.value)}%`}
        </Typography>
      </Box>
    </Box>
  );
}

LinearProgressWithLabel.propTypes = {
  /**
   * The value of the progress indicator for the determinate and buffer variants.
   * Value between 0 and 100.
   */
  value: PropTypes.number.isRequired,
};

export default function LinearWithValueLabel() {
  const [progress, setProgress] = React.useState(0);
  const [intervalNum, setIntervalNum] = React.useState(1);
  const [timeInterval, setTimeInterval] = React.useState(intervalNum * 10);
  const [loading, setLoading] = React.useState(false);

  let incrementBy = 1;

  const progressHandler = async () => {
    setLoading(true);
    setProgress(0);
    setInterval(
      () =>
        setProgress((prevCount) =>
          prevCount < 100 ? prevCount + incrementBy : prevCount
        ),
      timeInterval
    );
    setLoading(false);
  };

  React.useEffect(() => {
    setTimeInterval(intervalNum * 10);
  }, [intervalNum]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: "30%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: "10px",
          }}
        >
          <TextField
            type="number"
            onChange={(e) => {
              if (e.target.value > 1) {
                setIntervalNum(e.target.value);
              }
            }}
            value={intervalNum}
            inputProps={{ min: 1 }}
          />
          <Button disabled={loading} onClick={progressHandler}>
            Start
          </Button>
        </Box>
        <LinearProgressWithLabel value={progress} />
      </Box>
    </Box>
  );
}
