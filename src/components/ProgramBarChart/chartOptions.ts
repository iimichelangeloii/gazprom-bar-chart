import type { EChartsOption } from "echarts";

import { programData } from "../../data/programData";

const colors: Record<string, string> = {
  "В программе ЦП": "#1E9FF2",
  "В программе ИТ": "#004B8D",
  "Вне программ ЦП": "#22B573",
  "Вне программ ИТ": "#0B7A5A",
};

export const buildChartOptions = (): EChartsOption => {
  const periods = Array.from(new Set(programData.map((item) => item.period)));

  const getValues = (name: string) =>
    periods.map((period) => {
      const item = programData.find(
        (el) => el.period === period && el.name === name,
      );

      return item?.value ?? 0;
    });

  return {
    title: {
      text: "Проекты в программах и вне программ",
      subtext: "Сумма направлений относительно периода, направления и программ",
      left: 16,
      top: 8,
      textStyle: {
        fontSize: 16,
        fontWeight: 600,
        color: "#002033",
      },
      subtextStyle: {
        fontSize: 12,
        color: "#667985",
      },
    },

    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
      backgroundColor: "#ffffff",
      borderColor: "#E5EAF0",
      borderWidth: 1,
      padding: [14, 16],
      textStyle: {
        color: "#002033",
        fontSize: 13,
      },
      extraCssText:
        "box-shadow: 0 8px 24px rgba(0, 32, 51, 0.16); border-radius: 8px;",
      formatter: (params: any) => {
        const items = Array.isArray(params) ? params : [params];
        const period = items[0]?.axisValue || "";

        const getValue = (name: string) =>
          Number(items.find((item) => item.seriesName === name)?.value || 0);

        const programIT = getValue("В программе ИТ");
        const programCP = getValue("В программе ЦП");
        const outsideIT = getValue("Вне программ ИТ");
        const outsideCP = getValue("Вне программ ЦП");

        const programTotal = programIT + programCP;
        const outsideTotal = outsideIT + outsideCP;
        const total = programTotal + outsideTotal;

        const programPercent = total
          ? Math.round((programTotal / total) * 100)
          : 0;

        const outsidePercent = total ? 100 - programPercent : 0;

        return `
          <div style="min-width: 220px">
            <div style="font-weight: 700; margin-bottom: 12px;">
              ${period}
            </div>

            <div style="display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 8px;">
              <span>В программе</span>
              <span>${programPercent}% | ${programTotal} шт.</span>
            </div>

            <div style="display: flex; justify-content: space-between; gap: 16px; margin-bottom: 6px;">
              <span><span style="color:#004B8D">●</span> Проекты ИТ</span>
              <b>${programIT} шт.</b>
            </div>

            <div style="display: flex; justify-content: space-between; gap: 16px; margin-bottom: 12px;">
              <span><span style="color:#1E9FF2">●</span> Проекты ЦП</span>
              <b>${programCP} шт.</b>
            </div>

            <div style="display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 8px;">
              <span>Вне программ</span>
              <span>${outsidePercent}% | ${outsideTotal} шт.</span>
            </div>

            <div style="display: flex; justify-content: space-between; gap: 16px; margin-bottom: 6px;">
              <span><span style="color:#0B7A5A">●</span> Проекты ИТ</span>
              <b>${outsideIT} шт.</b>
            </div>

            <div style="display: flex; justify-content: space-between; gap: 16px;">
              <span><span style="color:#22B573">●</span> Проекты ЦП</span>
              <b>${outsideCP} шт.</b>
            </div>
          </div>
        `;
      },
    },

    legend: {
      bottom: 0,
      left: "center",
      itemWidth: 10,
      itemHeight: 10,
      textStyle: {
        fontSize: 11,
        color: "#667985",
      },
    },

    grid: {
      top: 88,
      left: 48,
      right: 24,
      bottom: 56,
      containLabel: true,
    },

    xAxis: {
      type: "category",
      data: periods,
      axisTick: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: "#D6DDE5",
        },
      },
      axisLabel: {
        color: "#667985",
        fontSize: 12,
      },
    },

    yAxis: {
      type: "value",
      min: 0,
      max: 1500,
      interval: 300,
      axisLabel: {
        color: "#667985",
        fontSize: 12,
      },
      splitLine: {
        lineStyle: {
          color: "#ECF1F4",
        },
      },
    },

    series: [
      {
        name: "В программе ИТ",
        type: "bar",
        stack: "program",
        barWidth: 24,
        itemStyle: {
          color: colors["В программе ИТ"],
        },
        label: {
          show: true,
          position: "inside",
          color: "#ffffff",
          fontSize: 10,
        },
        data: getValues("В программе ИТ"),
      },

      {
        name: "В программе ЦП",
        type: "bar",
        stack: "program",
        barWidth: 24,
        itemStyle: {
          color: colors["В программе ЦП"],
        },
        label: {
          show: true,
          position: "top",
          color: "#002033",
          fontSize: 10,
        },
        data: getValues("В программе ЦП"),
      },

      {
        name: "Вне программ ИТ",
        type: "bar",
        stack: "outside",
        barWidth: 24,
        itemStyle: {
          color: colors["Вне программ ИТ"],
        },
        label: {
          show: true,
          position: "inside",
          color: "#ffffff",
          fontSize: 10,
        },
        data: getValues("Вне программ ИТ"),
      },

      {
        name: "Вне программ ЦП",
        type: "bar",
        stack: "outside",
        barWidth: 24,
        itemStyle: {
          color: colors["Вне программ ЦП"],
        },
        label: {
          show: true,
          position: "top",
          color: "#002033",
          fontSize: 10,
        },
        data: getValues("Вне программ ЦП"),
      },
    ],
  };
};
