import React, { useEffect, useState } from "react";
import { UserGroupIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline";

const Dashboard = () => {
  const [counts, setCounts] = useState({
    candidates: 0,
    branches: 0,
  });

  //  Dummy calculation
  const fetchCounts = () => {
    const dummyCandidates = 25;
    const dummyBranches = 4;

    setCounts({
      candidates: dummyCandidates,
      branches: dummyBranches,
    });
  };

  useEffect(() => {
    fetchCounts();
  }, []);

  const stats = [
    {
      title: "No. of Candidates",
      value: counts.candidates,
      icon: <UserGroupIcon className="w-10 h-10 text-white" />,
      color: "bg-[#2BB5CE]",
    },
    {
      title: "No. of Branches",
      value: counts.branches,
      icon: <BuildingOfficeIcon className="w-10 h-10 text-white" />,
      color: "bg-[#2BB5CE]",
    },
  ];

  return (
    <div className="p-6 ">
      <h1 className="text-2xl font-bold text-gray-700 mb-6">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 cursor-pointer ${item.color}`}
          >
            <div>
              <h2 className="text-lg font-semibold text-white">{item.title}</h2>
              <p className="text-3xl font-bold text-white mt-2">{item.value}</p>
            </div>
            <div className="p-3 bg-white/20 rounded-full">{item.icon}</div>
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
