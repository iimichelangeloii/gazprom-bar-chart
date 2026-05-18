import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";

import { buildChartOptions } from "./chartOptions";

export function ProgramBarChart() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    chart.setOption(buildChartOptions());

    const resizeHandler = () => {
      chart.resize();
    };

    window.addEventListener("resize", resizeHandler);

    return () => {
      window.removeEventListener("resize", resizeHandler);
      chart.dispose();
    };
  }, []);

  return (
    <div
      ref={chartRef}
      style={{
        width: "100%",
        height: 600,
        background: "#ffffff",
        borderRadius: 20,
        padding: 16,
      }}
    />
  );
}
