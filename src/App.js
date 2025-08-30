import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line,
  PieChart, Pie, Cell
} from "recharts";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    Papa.parse("/data-to-visualize/Electric_Vehicle_Population_Data.csv", {
      download: true,
      header: true,
      complete: (result) => {
        setData(result.data);
      },
    });
  }, []);

  // 🔹 Bar Chart → EVs by Make
  const makeCount = data.reduce((acc, row) => {
    if (row.Make) acc[row.Make] = (acc[row.Make] || 0) + 1;
    return acc;
  }, {});
  const makeChartData = Object.entries(makeCount).map(([make, count]) => ({ make, count }));

  // 🔹 Line Chart → EVs by Model Year
  const vehiclesByYear = Object.entries(
    data.reduce((acc, row) => {
      const year = row["Model Year"];
      if (year) acc[year] = (acc[year] || 0) + 1;
      return acc;
    }, {})
  ).map(([year, count]) => ({ year, count }));

  // 🔹 Pie Chart → EV Type Distribution
  const typeDistribution = Object.entries(
    data.reduce((acc, row) => {
      const type = row["Electric Vehicle Type"];
      if (type) acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚗 EV Dashboard</h1>

      <h2>📊 Vehicles by Make</h2>
      <BarChart width={600} height={300} data={makeChartData}>
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="make" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart>

      <h2>📈 EVs Over the Years</h2>
      <LineChart width={600} height={300} data={vehiclesByYear}>
        <XAxis dataKey="year" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Tooltip />
        <Line type="monotone" dataKey="count" stroke="#82ca9d" />
      </LineChart>

      <h2>🥧 EV Type Distribution</h2>
      <PieChart width={400} height={400}>
        <Pie
          data={typeDistribution}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={150}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {typeDistribution.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>

      <h2>🔍 Data Preview</h2>
      <table border="1">
        <thead>
          <tr>
            {data.length > 0 &&
              Object.keys(data[0]).map((key) => <th key={key}>{key}</th>)}
          </tr>
        </thead>
        <tbody>
          {data.slice(0, 10).map((row, i) => (
            <tr key={i}>
              {Object.values(row).map((val, j) => (
                <td key={j}>{val}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
