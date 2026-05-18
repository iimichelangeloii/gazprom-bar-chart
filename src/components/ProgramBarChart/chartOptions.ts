import { programData } from "../../data/programData";

export const buildChartOptions = () => {
  const periods = Array.from(new Set(programData.map((item) => item.period)));

  const names = Array.from(new Set(programData.map((item) => item.name)));

  const colors: Record<string, string> = {
    "В программе ЦП": "#56B9F2",
    "В программе ИТ": "#0078D2",
    "Вне программ ЦП": "#F2C94C",
    "Вне программ ИТ": "#EB5757",
  };

  return {
    title: {
      text: "Распределение по программам",
      left: "center",
    },

    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },

    legend: {
      top: 40,
    },

    grid: {
      top: 100,
      left: 40,
      right: 40,
      bottom: 40,
    },

    xAxis: {
      type: "category",
      data: periods,
    },

    yAxis: {
      type: "value",
    },

    series: names.map((name) => ({
      name,
      type: "bar",
      stack: "total",

      itemStyle: {
        color: colors[name],
      },

      data: periods.map((period) => {
        const item = programData.find(
          (el) => el.period === period && el.name === name,
        );

        return item?.value ?? 0;
      }),
    })),
  };
};
