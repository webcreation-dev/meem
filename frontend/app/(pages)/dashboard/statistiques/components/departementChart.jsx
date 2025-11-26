"use client";

import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register ChartJS modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DepartementChart = ({ data }) => {
  const labels = data?.royalties?.data?.map((royalty) => royalty.departement);
  const counts = data?.royalties?.data?.map((royalty) =>
    parseInt(royalty.count, 10)
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: "Nombre de Royalties",
        data: counts,
        backgroundColor: "#1B4176", // Couleur des barres
        borderRadius: 5, // Arrondir les coins des barres
        borderSkipped: false, // Empêcher la bordure sur un côté
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false, // Hide the legend
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.raw} demandes`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 100,
          callback: (value) => `${value}+`,
        },
        grid: {
          display: false, // Disable grid lines on Y axis
        },
      },
      x: {
        grid: {
          display: false, // Disable grid lines on Y axis
        },
      },
    },
  };

  return (
    <div>
      <div className="flex flex-row mb-8 gap-[24px] flex-wrap">
        <article className="bg-[#E8ECF1] p-[24px] rounded-[10px] border hover:border-[#1B4176] transition-all duration-200 hover:scale-105 flex flex-col justify-between gap-y-2 w-[350px] md:w-[550px] min-h-[140px]">
          <h3 className="text-[#132E54] font-montserrat text-[20px] uppercase font-semibold">
            Total des redevances d'exploitations
          </h3>
          <p className="text-[#1B4176] font-montserrat text-[49px] font-semibold">
            {/* {getStats.applications.countOnType.find(
                (item: CountOnType) => item.type_demande === "EXPLOITATION"
              )?.count || 0} */}
            {data?.royalties?.total || 0}
          </p>
        </article>
      </div>
      {/* <h2 className="text-center text-[#1B4176] text-[20px] font-bold">
        Redevance d'exploitation - Nombres liés aux départements
      </h2> */}
      <Bar data={chartData} options={options} />
      {/* <p className="text-center text-[#1B4176] text-[14px]">
        Janvier 2024 - Août 2024
      </p> */}
      {/* <div className=" flex justify-start mt-4"> */}
        {/* <button className="bg-[#E9EFF4] text-[#1B4176] p-2 rounded-lg">
          Voir les détails
        </button> */}
        {/* <button className="text-[13px] w-[210px] font-montserrat text-[#1B4176] font-medium bg-[#E9EFF4] p-[10px] rounded-[7px] hover:bg-[#4676FB69] transition-all duration-200">
          Voir les détails
        </button> */}
      {/* </div> */}
    </div>
  );
};

export default DepartementChart;
