import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import Plot from 'react-plotly.js';
import { ChevronLeft, ChevronRight } from "lucide-react";

// Note: Ensure d3 and plotly are installed: npm install d3 plotly.js react-plotly.js

// Sample data from CSV file - Extended with more data points
const sampleData = [
  { timestamp: "2024-01-01", lat: 7.624, lon: 79.803, depth_m: 0, species: "Sardinella longiceps", abundance: 384, temp_c: 28.65, salinity_psu: 35.46, chl_mg_m3: 0.24, source: "eDNA" },
  { timestamp: "2024-01-01", lat: 7.575, lon: 76.463, depth_m: 0, species: "Epinephelus marginatus", abundance: 400, temp_c: 28.33, salinity_psu: 35.29, chl_mg_m3: 0.4, source: "eDNA" },
  { timestamp: "2024-01-01", lat: 6.923, lon: 79.209, depth_m: 0, species: "Porites lutea (coral)", abundance: 23, temp_c: 27.32, salinity_psu: 35.18, chl_mg_m3: 0.1, source: "eDNA" },
  { timestamp: "2024-01-01", lat: 7.314, lon: 79.315, depth_m: 0, species: "Zooplankton", abundance: 26361, temp_c: 26.65, salinity_psu: 34.74, chl_mg_m3: 0.59, source: "underwater_camera" },
  { timestamp: "2024-01-16", lat: 7.186, lon: 76.308, depth_m: 20, species: "Coris julis", abundance: 478, temp_c: 27.19, salinity_psu: 34.85, chl_mg_m3: 0.94, source: "satellite" },
  { timestamp: "2024-01-31", lat: 8.685, lon: 77.471, depth_m: 0, species: "Sardinella longiceps", abundance: 445, temp_c: 29.41, salinity_psu: 35.42, chl_mg_m3: 0.58, source: "trawl_survey" },
  { timestamp: "2024-02-15", lat: 8.588, lon: 78.28, depth_m: 50, species: "Epinephelus marginatus", abundance: 370, temp_c: 28.23, salinity_psu: 34.76, chl_mg_m3: 0.99, source: "eDNA" },
  { timestamp: "2024-03-01", lat: 7.147, lon: 78.492, depth_m: 100, species: "Cymodocea serrulata (seagrass)", abundance: 41, temp_c: 30.39, salinity_psu: 35.55, chl_mg_m3: 0.67, source: "underwater_camera" },
  { timestamp: "2024-03-16", lat: 7.34, lon: 79.819, depth_m: 100, species: "Thunnus albacares", abundance: 36, temp_c: 28.38, salinity_psu: 35.5, chl_mg_m3: 0.65, source: "underwater_camera" },
  { timestamp: "2024-04-15", lat: 6.536, lon: 79.88, depth_m: 50, species: "Porites lutea (coral)", abundance: 5, temp_c: 28.22, salinity_psu: 35.0, chl_mg_m3: 0.17, source: "eDNA" },
  { timestamp: "2024-05-15", lat: 7.054, lon: 76.837, depth_m: 0, species: "Thunnus albacares", abundance: 310, temp_c: 27.72, salinity_psu: 34.31, chl_mg_m3: 0.66, source: "underwater_camera" },
  { timestamp: "2024-06-14", lat: 8.886, lon: 76.807, depth_m: 20, species: "Phytoplankton", abundance: 35485, temp_c: 27.68, salinity_psu: 34.9, chl_mg_m3: 0.83, source: "underwater_camera" },
  { timestamp: "2024-07-14", lat: 6.664, lon: 77.341, depth_m: 20, species: "Phytoplankton", abundance: 12560, temp_c: 26.99, salinity_psu: 34.5, chl_mg_m3: 0.58, source: "underwater_camera" },
  { timestamp: "2024-08-13", lat: 7.379, lon: 79.585, depth_m: 100, species: "Thunnus albacares", abundance: 404, temp_c: 28.33, salinity_psu: 34.62, chl_mg_m3: 0.48, source: "trawl_survey" },
  { timestamp: "2024-09-12", lat: 9.048, lon: 76.999, depth_m: 20, species: "Cymodocea serrulata (seagrass)", abundance: 44, temp_c: 26.47, salinity_psu: 34.98, chl_mg_m3: 0.99, source: "underwater_camera" },
  { timestamp: "2024-10-12", lat: 7.195, lon: 79.771, depth_m: 0, species: "Porites lutea (coral)", abundance: 49, temp_c: 29.17, salinity_psu: 35.49, chl_mg_m3: 0.56, source: "satellite" },
  { timestamp: "2024-11-11", lat: 7.139, lon: 76.125, depth_m: 10, species: "Cymodocea serrulata (seagrass)", abundance: 47, temp_c: 26.75, salinity_psu: 35.43, chl_mg_m3: 0.88, source: "satellite" },
  { timestamp: "2024-12-11", lat: 7.242, lon: 79.483, depth_m: 20, species: "Thunnus albacares", abundance: 336, temp_c: 28.77, salinity_psu: 34.15, chl_mg_m3: 0.42, source: "satellite" },
  // Adding more historical data for better trends
  { timestamp: "2023-01-15", lat: 7.5, lon: 79.0, depth_m: 15, species: "Sardinella longiceps", abundance: 350, temp_c: 28.0, salinity_psu: 35.0, chl_mg_m3: 0.3, source: "eDNA" },
  { timestamp: "2023-06-15", lat: 8.0, lon: 77.0, depth_m: 25, species: "Epinephelus marginatus", abundance: 280, temp_c: 27.5, salinity_psu: 34.8, chl_mg_m3: 0.5, source: "trawl_survey" },
  { timestamp: "2023-12-15", lat: 7.8, lon: 78.0, depth_m: 35, species: "Thunnus albacares", abundance: 250, temp_c: 28.8, salinity_psu: 35.2, chl_mg_m3: 0.4, source: "satellite" },
  { timestamp: "2022-03-20", lat: 7.2, lon: 76.5, depth_m: 5, species: "Sardinella longiceps", abundance: 320, temp_c: 27.8, salinity_psu: 34.9, chl_mg_m3: 0.35, source: "eDNA" },
  { timestamp: "2022-09-10", lat: 8.5, lon: 79.5, depth_m: 45, species: "Epinephelus marginatus", abundance: 290, temp_c: 28.5, salinity_psu: 35.1, chl_mg_m3: 0.45, source: "underwater_camera" }
];

const useResizeObserver = (ref) => {
  const [dimensions, setDimensions] = useState();
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver((entries) => {
      if (!Array.isArray(entries)) return;
      const entry = entries[0];
      setDimensions(entry.contentRect);
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [ref]);
  return dimensions;
};

const LineChart = ({ data, title, xKey, yKey, color = "#60a5fa" }) => {
  const wrapperRef = useRef(null);
  const svgRef = useRef(null);
  const dims = useResizeObserver(wrapperRef);

  useEffect(() => {
    if (!data || data.length === 0) return;
    const margin = { top: 30, right: 30, bottom: 60, left: 60 };
    const width = (dims?.width || 700) - margin.left - margin.right;
    const height = 320 - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom);

    const g = svg.select("g.chart");
    if (g.empty()) svg.append("g").attr("class", "chart").attr("transform", `translate(${margin.left},${margin.top})`);

    const chart = svg.select("g.chart");
    chart.selectAll("*").remove();

    // Add gradient definition
    const defs = svg.select("defs").empty() ? svg.append("defs") : svg.select("defs");
    const gradient = defs.selectAll("linearGradient").data([color]).enter().append("linearGradient")
      .attr("id", "lineGradient")
      .attr("gradientUnits", "userSpaceOnUse");
    gradient.append("stop").attr("offset", "0%").attr("stop-color", color).attr("stop-opacity", 0.8);
    gradient.append("stop").attr("offset", "100%").attr("stop-color", color).attr("stop-opacity", 0.2);

    const parseDate = d3.timeParse("%Y-%m-%d");
    const x = d3.scaleUtc()
      .domain(d3.extent(data, d => parseDate(d[xKey])))
      .range([0, width]);

    const y = d3.scaleLinear()
      .domain(d3.extent(data, d => d[yKey])).nice()
      .range([height, 0]);

    // Add grid lines
    chart.append("g")
      .attr("class", "grid")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(5).tickSize(-height).tickFormat(""))
      .selectAll("line")
      .style("stroke", "#e5e7eb")
      .style("stroke-width", 0.5);

    chart.append("g")
      .attr("class", "grid")
      .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickFormat(""))
      .selectAll("line")
      .style("stroke", "#e5e7eb")
      .style("stroke-width", 0.5);

    // Area under the curve
    const area = d3.area()
      .x(d => x(parseDate(d[xKey])))
      .y0(height)
      .y1(d => y(d[yKey]))
      .curve(d3.curveMonotoneX);

    chart.append("path")
      .datum(data)
      .attr("fill", "url(#lineGradient)")
      .attr("d", area)
      .style("opacity", 0)
      .transition()
      .duration(1000)
      .style("opacity", 0.3);

    const line = d3.line()
      .x(d => x(parseDate(d[xKey])))
      .y(d => y(d[yKey]))
      .curve(d3.curveMonotoneX);

    // Axes with styling
    chart.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(5))
      .selectAll("text")
      .style("font-size", "12px")
      .style("fill", "#6b7280");

    chart.append("g")
      .call(d3.axisLeft(y).ticks(5))
      .selectAll("text")
      .style("font-size", "12px")
      .style("fill", "#6b7280");

    // Animated line
    const path = chart.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", color)
      .attr("stroke-width", 3)
      .attr("stroke-linecap", "round")
      .attr("d", line);

    const totalLength = path.node().getTotalLength();
    path.attr("stroke-dasharray", totalLength + " " + totalLength)
      .attr("stroke-dashoffset", totalLength)
      .transition()
      .duration(1500)
      .ease(d3.easeLinear)
      .attr("stroke-dashoffset", 0);

    // Animated circles
    chart.selectAll("circle")
      .data(data)
      .enter().append("circle")
      .attr("cx", d => x(parseDate(d[xKey])))
      .attr("cy", d => y(d[yKey]))
      .attr("r", 0)
      .attr("fill", color)
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 2)
      .transition()
      .duration(1000)
      .delay((d, i) => i * 50)
      .attr("r", 4);

    // Hover effects
    chart.selectAll("circle")
      .on("mouseover", function(event, d) {
        d3.select(this).transition().duration(200).attr("r", 6);
      })
      .on("mouseout", function(event, d) {
        d3.select(this).transition().duration(200).attr("r", 4);
      });

  }, [data, dims, xKey, yKey, color]);

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-teal-500 rounded-full mr-3"></div>
        {title}
      </h3>
      <div ref={wrapperRef}>
        <svg ref={svgRef}></svg>
      </div>
    </div>
  );
};

const BarChart = ({ data, title, xKey, yKey, color = "#34d399" }) => {
  const wrapperRef = useRef(null);
  const svgRef = useRef(null);
  const dims = useResizeObserver(wrapperRef);

  useEffect(() => {
    if (!data || data.length === 0) return;
    const margin = { top: 30, right: 30, bottom: 80, left: 70 };
    const width = (dims?.width || 700) - margin.left - margin.right;
    const height = 350 - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom);

    const g = svg.select("g.chart");
    if (g.empty()) svg.append("g").attr("class", "chart").attr("transform", `translate(${margin.left},${margin.top})`);

    const chart = svg.select("g.chart");
    chart.selectAll("*").remove();

    // Define gradient
    const defs = svg.select("defs").empty() ? svg.append("defs") : svg.select("defs");
    const barGradient = defs.selectAll("linearGradient").data([color]).enter().append("linearGradient")
      .attr("id", "barGradient")
      .attr("x1", 0).attr("y1", 0)
      .attr("x2", 0).attr("y2", 1);
    barGradient.append("stop").attr("offset", "0%").attr("stop-color", color).attr("stop-opacity", 1);
    barGradient.append("stop").attr("offset", "100%").attr("stop-color", color).attr("stop-opacity", 0.6);

    const x = d3.scaleBand()
      .domain(data.map(d => d[xKey]))
      .range([0, width])
      .padding(0.3);

    const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => d[yKey]) || 1]).nice()
      .range([height, 0]);

    // Grid lines
    chart.append("g")
      .attr("class", "grid")
      .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickFormat(""))
      .selectAll("line")
      .style("stroke", "#f1f5f9")
      .style("stroke-width", 1);

    // Axes with styling
    chart.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "rotate(-45)")
      .style("text-anchor", "end")
      .style("font-size", "11px")
      .style("fill", "#64748b")
      .style("font-weight", "500");

    chart.append("g")
      .call(d3.axisLeft(y).ticks(5))
      .selectAll("text")
      .style("font-size", "12px")
      .style("fill", "#64748b")
      .style("font-weight", "500");

    // Animated bars
    chart.selectAll("rect")
      .data(data)
      .enter().append("rect")
      .attr("x", d => x(d[xKey]))
      .attr("y", height)
      .attr("width", x.bandwidth())
      .attr("height", 0)
      .attr("fill", "url(#barGradient)")
      .attr("rx", 4)
      .attr("ry", 4)
      .transition()
      .duration(800)
      .delay((d, i) => i * 100)
      .ease(d3.easeCubicOut)
      .attr("y", d => y(d[yKey]))
      .attr("height", d => height - y(d[yKey]));

    // Hover effects
    chart.selectAll("rect")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .transition().duration(200)
          .attr("opacity", 0.8)
          .attr("stroke", color)
          .attr("stroke-width", 2);
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .transition().duration(200)
          .attr("opacity", 1)
          .attr("stroke", "none");
      });

  }, [data, dims, xKey, yKey, color]);

  return (
    <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <div className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-600 rounded-full mr-3"></div>
        {title}
      </h3>
      <div ref={wrapperRef}>
        <svg ref={svgRef}></svg>
      </div>
    </div>
  );
};

const ScatterPlot = ({ data, title, xKey, yKey, colorKey, color = "#f59e0b" }) => {
  const wrapperRef = useRef(null);
  const svgRef = useRef(null);
  const dims = useResizeObserver(wrapperRef);

  useEffect(() => {
    if (!data || data.length === 0) return;
    const margin = { top: 30, right: 120, bottom: 60, left: 70 };
    const width = (dims?.width || 700) - margin.left - margin.right;
    const height = 350 - margin.top - margin.bottom;

    const svg = d3.select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom);

    const g = svg.select("g.chart");
    if (g.empty()) svg.append("g").attr("class", "chart").attr("transform", `translate(${margin.left},${margin.top})`);

    const chart = svg.select("g.chart");
    chart.selectAll("*").remove();

    const x = d3.scaleLinear().domain(d3.extent(data, d => d[xKey])).nice().range([0, width]);
    const y = d3.scaleLinear().domain(d3.extent(data, d => d[yKey])).nice().range([height, 0]);

    const colorScale = colorKey ? d3.scaleOrdinal(d3.schemeSet2) : null;

    // Grid lines
    chart.append("g")
      .attr("class", "grid")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(6).tickSize(-height).tickFormat(""))
      .selectAll("line")
      .style("stroke", "#f1f5f9")
      .style("stroke-width", 1);

    chart.append("g")
      .attr("class", "grid")
      .call(d3.axisLeft(y).ticks(6).tickSize(-width).tickFormat(""))
      .selectAll("line")
      .style("stroke", "#f1f5f9")
      .style("stroke-width", 1);

    // Axes
    chart.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(6))
      .selectAll("text")
      .style("font-size", "12px")
      .style("fill", "#64748b");

    chart.append("g")
      .call(d3.axisLeft(y).ticks(6))
      .selectAll("text")
      .style("font-size", "12px")
      .style("fill", "#64748b");

    // Add axis labels
    chart.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0 - margin.left)
      .attr("x", 0 - (height / 2))
      .attr("dy", "1em")
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#374151")
      .text(yKey.charAt(0).toUpperCase() + yKey.slice(1));

    chart.append("text")
      .attr("transform", `translate(${width / 2}, ${height + margin.bottom - 20})`)
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#374151")
      .text(xKey.charAt(0).toUpperCase() + xKey.slice(1));

    // Animated circles
    chart.selectAll("circle")
      .data(data)
      .enter().append("circle")
      .attr("cx", d => x(d[xKey]))
      .attr("cy", d => y(d[yKey]))
      .attr("r", 0)
      .attr("fill", colorKey ? d => colorScale(d[colorKey]) : color)
      .attr("opacity", 0.7)
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 1)
      .transition()
      .duration(800)
      .delay((d, i) => i * 20)
      .attr("r", 6);

    // Hover effects and tooltips
    const tooltip = d3.select("body").append("div")
      .attr("class", "tooltip")
      .style("opacity", 0)
      .style("position", "absolute")
      .style("background", "rgba(0,0,0,0.8)")
      .style("color", "white")
      .style("padding", "8px 12px")
      .style("border-radius", "6px")
      .style("font-size", "12px")
      .style("pointer-events", "none");

    chart.selectAll("circle")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .transition().duration(200)
          .attr("r", 8)
          .attr("stroke-width", 2);

        tooltip.transition().duration(200).style("opacity", .9);
        tooltip.html(colorKey ? `${d[colorKey]}<br/>${xKey}: ${d[xKey]}<br/>${yKey}: ${d[yKey]}` : `${xKey}: ${d[xKey]}<br/>${yKey}: ${d[yKey]}`)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .transition().duration(200)
          .attr("r", 6)
          .attr("stroke-width", 1);

        tooltip.transition().duration(500).style("opacity", 0);
      });

    // Legend for color key
    if (colorKey) {
      const legendData = Array.from(new Set(data.map(d => d[colorKey]))).slice(0, 8);
      const legend = svg.append("g")
        .attr("transform", `translate(${width + margin.left + 20}, ${margin.top + 20})`);

      legend.selectAll("rect")
        .data(legendData)
        .enter().append("rect")
        .attr("x", 0)
        .attr("y", (d, i) => i * 20)
        .attr("width", 12)
        .attr("height", 12)
        .attr("fill", d => colorScale(d))
        .attr("rx", 2);

      legend.selectAll("text")
        .data(legendData)
        .enter().append("text")
        .attr("x", 18)
        .attr("y", (d, i) => i * 20 + 9)
        .text(d => d.length > 15 ? d.substring(0, 15) + "..." : d)
        .style("font-size", "11px")
        .style("fill", "#374151");
    }

  }, [data, dims, xKey, yKey, colorKey, color]);

  return (
    <div className="bg-gradient-to-br from-white to-orange-50 rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <div className="w-1 h-6 bg-gradient-to-b from-orange-500 to-amber-600 rounded-full mr-3"></div>
        {title}
      </h3>
      <div ref={wrapperRef}>
        <svg ref={svgRef}></svg>
      </div>
    </div>
  );
};

const DonutChart = ({ data, title, color = "#8b5cf6" }) => {
  const wrapperRef = useRef(null);
  const svgRef = useRef(null);
  const dims = useResizeObserver(wrapperRef);

  useEffect(() => {
    if (!data || data.length === 0) return;
    const width = dims?.width || 400;
    const height = 350;
    const radius = Math.min(width, height) / 2 - 40;

    const svg = d3.select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    svg.selectAll("*").remove();

    const g = svg.append("g")
      .attr("transform", `translate(${width/2}, ${height/2})`);

    const colorScale = d3.scaleOrdinal(d3.schemeSet3);

    const pie = d3.pie()
      .value(d => d.value)
      .sort(null)
      .padAngle(0.02);

    const arc = d3.arc()
      .innerRadius(radius * 0.6)
      .outerRadius(radius);

    const outerArc = d3.arc()
      .innerRadius(radius * 1.1)
      .outerRadius(radius * 1.1);

    const arcs = g.selectAll("arc")
      .data(pie(data))
      .enter().append("g")
      .attr("class", "arc");

    // Add paths with animations
    arcs.append("path")
      .attr("d", arc)
      .attr("fill", d => colorScale(d.data.label))
      .attr("stroke", "white")
      .attr("stroke-width", 2)
      .style("opacity", 0)
      .transition()
      .duration(1000)
      .delay((d, i) => i * 100)
      .style("opacity", 1)
      .attrTween("d", function(d) {
        const i = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
        return function(t) { return arc(i(t)); };
      });

    // Add hover effects
    arcs.selectAll("path")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr("transform", function(d) {
            const [x, y] = arc.centroid(d);
            return `translate(${x * 0.1}, ${y * 0.1})`;
          })
          .style("filter", "brightness(1.1)");
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr("transform", "translate(0,0)")
          .style("filter", "brightness(1)");
      });

    // Add labels with leader lines
    arcs.append("text")
      .attr("transform", function(d) {
        return `translate(${outerArc.centroid(d)})`;
      })
      .attr("text-anchor", function(d) {
        return (outerArc.centroid(d)[0] > 0) ? "start" : "end";
      })
      .style("font-size", "12px")
      .style("font-weight", "500")
      .style("fill", "#374151")
      .style("opacity", 0)
      .transition()
      .duration(1000)
      .delay(800)
      .style("opacity", 1)
      .text(d => d.data.label);

    // Add percentage labels in center
    arcs.append("text")
      .attr("transform", d => `translate(${arc.centroid(d)})`)
      .attr("text-anchor", "middle")
      .style("font-size", "11px")
      .style("font-weight", "bold")
      .style("fill", "white")
      .style("opacity", 0)
      .transition()
      .duration(1000)
      .delay(1200)
      .style("opacity", 1)
      .text(d => {
        const total = data.reduce((sum, item) => sum + item.value, 0);
        const percent = Math.round((d.data.value / total) * 100);
        return percent > 5 ? `${percent}%` : '';
      });

  }, [data, dims]);

  return (
    <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-indigo-600 rounded-full mr-3"></div>
        {title}
      </h3>
      <div ref={wrapperRef}>
        <svg ref={svgRef}></svg>
      </div>
    </div>
  );
};

// Plotly Chart Components
const PlotlyChart = ({ data, layout, title, config = {} }) => {
  return (
    <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <div className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-blue-600 rounded-full mr-3"></div>
        {title}
      </h3>
      <Plot
        data={data}
        layout={{
          ...layout,
          height: 400,
          margin: { t: 30, r: 30, b: 60, l: 60 },
          showlegend: true,
          legend: { 
            orientation: "h", 
            y: -0.15,
            x: 0.5,
            xanchor: 'center',
            bgcolor: 'rgba(255,255,255,0.8)',
            bordercolor: '#e5e7eb',
            borderwidth: 1
          },
          plot_bgcolor: 'rgba(248,250,252,0.5)',
          paper_bgcolor: 'rgba(255,255,255,0)',
          font: { 
            family: 'Inter, system-ui, sans-serif',
            size: 12,
            color: '#374151'
          },
          xaxis: {
            ...layout.xaxis,
            gridcolor: '#f1f5f9',
            gridwidth: 1,
            showgrid: true,
            zeroline: false,
            tickfont: { color: '#6b7280' }
          },
          yaxis: {
            ...layout.yaxis,
            gridcolor: '#f1f5f9',
            gridwidth: 1,
            showgrid: true,
            zeroline: false,
            tickfont: { color: '#6b7280' }
          }
        }}
        config={{ 
          responsive: true, 
          displayModeBar: false, 
          displaylogo: false,
          ...config 
        }}
        style={{ width: "100%", height: "400px" }}
      />
    </div>
  );
};

const Visuals = () => {
  // const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
  // const [eventsPerDay, setEventsPerDay] = useState([]);
  // const [topSpecies, setTopSpecies] = useState([]);
  // const [locations, setLocations] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  // Process sample data for visualizations
  const processedData = {
    temperatureSalinityOverTime: sampleData
      .map(item => ({
        date: item.timestamp,
        temperature: item.temp_c,
        salinity: item.salinity_psu,
        species: item.species
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date)),

    // Year vs Abundance
    yearlyAbundance: sampleData.reduce((acc, item) => {
      const year = new Date(item.timestamp).getFullYear();
      const existing = acc.find(x => x.year === year);
      if (existing) {
        existing.totalAbundance += item.abundance;
        existing.count++;
      } else {
        acc.push({ year, totalAbundance: item.abundance, count: 1 });
      }
      return acc;
    }, []).sort((a, b) => a.year - b.year),

    // Depth migration over time
    depthOverTime: sampleData.map(item => ({
      date: item.timestamp,
      depth: item.depth_m,
      species: item.species,
      year: new Date(item.timestamp).getFullYear()
    })).sort((a, b) => new Date(a.date) - new Date(b.date)),

    // Region vs Temperature (using lat ranges as regions)
    regionTemperature: sampleData.reduce((acc, item) => {
      let region;
      if (item.lat < 7) region = "Southern Waters";
      else if (item.lat < 8) region = "Central Waters";
      else region = "Northern Waters";
      
      const existing = acc.find(x => x.region === region);
      if (existing) {
        existing.totalTemp += item.temp_c;
        existing.count++;
        existing.avgTemp = existing.totalTemp / existing.count;
      } else {
        acc.push({ region, totalTemp: item.temp_c, count: 1, avgTemp: item.temp_c });
      }
      return acc;
    }, []),

    // Seasonal trends
    seasonalData: sampleData.map(item => {
      const month = new Date(item.timestamp).getMonth() + 1;
      let season;
      if (month >= 12 || month <= 2) season = "Winter";
      else if (month >= 3 && month <= 5) season = "Spring";
      else if (month >= 6 && month <= 8) season = "Summer";
      else season = "Autumn";
      
      return {
        season,
        temperature: item.temp_c,
        abundance: item.abundance,
        species: item.species
      };
    }),

    // Species abundance over years (for stacked chart)
    speciesYearlyAbundance: (() => {
      const result = {};
      sampleData.forEach(item => {
        const year = new Date(item.timestamp).getFullYear();
        if (!result[item.species]) result[item.species] = {};
        if (!result[item.species][year]) result[item.species][year] = 0;
        result[item.species][year] += item.abundance;
      });
      return result;
    })(),

    speciesAbundance: sampleData.reduce((acc, item) => {
      const existing = acc.find(x => x.species === item.species);
      if (existing) {
        existing.totalAbundance += item.abundance;
      } else {
        acc.push({ species: item.species, totalAbundance: item.abundance });
      }
      return acc;
    }, []).sort((a, b) => b.totalAbundance - a.totalAbundance).slice(0, 10),

    depthDistribution: sampleData.map(item => ({
      depth: item.depth_m,
      salinity: item.salinity_psu,
      species: item.species
    })),

    sourceDistribution: sampleData.reduce((acc, item) => {
      const existing = acc.find(x => x.label === item.source);
      if (existing) {
        existing.value++;
      } else {
        acc.push({ label: item.source, value: 1 });
      }
      return acc;
    }, []),

    locationData: sampleData.map(item => ({
      lat: item.lat,
      lon: item.lon,
      species: item.species
    })),

    chlorophyllByTemp: sampleData.map(item => ({
      temperature: item.temp_c,
      chlorophyll: item.chl_mg_m3,
      species: item.species
    }))
  };

  // useEffect(() => {
  //   const fetchAll = async () => {
  //     try {
  //       setLoading(true);
  //       const [eventsRes, speciesRes, locRes] = await Promise.all([
  //         fetch(`${API_BASE_URL}/summary/events-per-day?days=30`),
  //         fetch(`${API_BASE_URL}/summary/top-species?days=30&limit=10`),
  //         fetch(`${API_BASE_URL}/summary/recent-locations?days=30&limit=1000`)
  //       ]);
  //       if (!eventsRes.ok || !speciesRes.ok || !locRes.ok) throw new Error("Failed to fetch one or more datasets");
  //       const [eventsData, speciesData, locData] = await Promise.all([
  //         eventsRes.json(), speciesRes.json(), locRes.json()
  //       ]);
  //       setEventsPerDay(eventsData);
  //       setTopSpecies(speciesData);
  //       setLocations(locData);
  //     } catch (e) {
  //       setError(e.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchAll();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  const renderPage1 = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <LineChart 
        title="Temperature Over Time (°C)" 
        data={processedData.temperatureSalinityOverTime}
        xKey="date"
        yKey="temperature"
        color="#ef4444"
      />
      <PlotlyChart
        title="Year vs Fish Abundance"
        data={[{
          x: processedData.yearlyAbundance.map(d => d.year),
          y: processedData.yearlyAbundance.map(d => d.totalAbundance),
          type: 'scatter',
          mode: 'lines+markers',
          marker: { color: '#3b82f6', size: 8 },
          line: { color: '#3b82f6', width: 3 }
        }]}
        layout={{
          xaxis: { title: 'Year' },
          yaxis: { title: 'Total Fish Abundance' },
          plot_bgcolor: 'rgba(0,0,0,0)',
          paper_bgcolor: 'rgba(0,0,0,0)'
        }}
      />
      <div className="md:col-span-2">
        <PlotlyChart
          title="Species Depth Migration Over Time"
          data={processedData.depthOverTime.map(item => ({
            x: [item.date],
            y: [item.depth],
            name: item.species,
            type: 'scatter',
            mode: 'markers',
            marker: { size: 6 }
          }))}
          layout={{
            xaxis: { title: 'Date' },
            yaxis: { title: 'Depth (meters)', autorange: 'reversed' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
          }}
        />
      </div>
    </div>
  );

  const renderPage2 = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <PlotlyChart
        title="Region vs Average Temperature"
        data={[{
          x: processedData.regionTemperature.map(d => d.region),
          y: processedData.regionTemperature.map(d => d.avgTemp),
          type: 'bar',
          marker: { color: ['#ef4444', '#f59e0b', '#10b981'] }
        }]}
        layout={{
          xaxis: { title: 'Region' },
          yaxis: { title: 'Average Temperature (°C)' },
          plot_bgcolor: 'rgba(0,0,0,0)',
          paper_bgcolor: 'rgba(0,0,0,0)'
        }}
      />
      <PlotlyChart
        title="Seasonal Temperature Trends"
        data={[{
          x: ['Winter', 'Spring', 'Summer', 'Autumn'],
          y: ['Winter', 'Spring', 'Summer', 'Autumn'].map(season => {
            const seasonData = processedData.seasonalData.filter(d => d.season === season);
            return seasonData.reduce((sum, d) => sum + d.temperature, 0) / seasonData.length;
          }),
          type: 'scatter',
          mode: 'lines+markers',
          marker: { color: '#8b5cf6', size: 10 },
          line: { color: '#8b5cf6', width: 3 }
        }]}
        layout={{
          xaxis: { title: 'Season' },
          yaxis: { title: 'Average Temperature (°C)' },
          plot_bgcolor: 'rgba(0,0,0,0)',
          paper_bgcolor: 'rgba(0,0,0,0)'
        }}
      />
      <div className="md:col-span-2">
        <PlotlyChart
          title="Species Abundance Over Years (Stacked)"
          data={Object.keys(processedData.speciesYearlyAbundance).slice(0, 6).map(species => ({
            x: Object.keys(processedData.speciesYearlyAbundance[species]).map(Number).sort(),
            y: Object.keys(processedData.speciesYearlyAbundance[species]).map(Number).sort().map(year => 
              processedData.speciesYearlyAbundance[species][year] || 0
            ),
            type: 'bar',
            name: species.length > 20 ? species.substring(0, 20) + '...' : species
          }))}
          layout={{
            barmode: 'stack',
            xaxis: { title: 'Year' },
            yaxis: { title: 'Abundance' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
          }}
        />
      </div>
    </div>
  );

  const renderPage3 = () => (
    <div className="grid grid-cols-1 gap-6">
      <PlotlyChart
        title="Marine Species Abundance Hotspots (Geospatial)"
        data={[{
          type: 'scattergeo',
          lon: sampleData.map(d => d.lon),
          lat: sampleData.map(d => d.lat),
          text: sampleData.map(d => `${d.species}: ${d.abundance}`),
          mode: 'markers',
          marker: {
            size: sampleData.map(d => Math.log(d.abundance + 1) * 3),
            color: sampleData.map(d => d.abundance),
            colorscale: 'Viridis',
            colorbar: { title: 'Abundance' },
            line: { width: 0.5, color: 'white' }
          }
        }]}
        layout={{
          geo: {
            resolution: 50,
            showland: true,
            landcolor: 'rgb(243, 243, 243)',
            coastlinecolor: 'rgb(204, 204, 204)',
            projection: { type: 'mercator' },
            lonaxis: { range: [75, 81] },
            lataxis: { range: [6, 10] },
            showlakes: true,
            lakecolor: 'rgb(255, 255, 255)'
          },
          height: 500,
          plot_bgcolor: 'rgba(0,0,0,0)',
          paper_bgcolor: 'rgba(0,0,0,0)'
        }}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PlotlyChart
          title="Abundance Heatmap by Location"
          data={[{
            z: (() => {
              const latBins = {};
              sampleData.forEach(d => {
                const latBin = Math.round(d.lat * 2) / 2;
                const lonBin = Math.round(d.lon * 2) / 2;
                const key = `${latBin}-${lonBin}`;
                if (!latBins[key]) latBins[key] = { lat: latBin, lon: lonBin, abundance: 0 };
                latBins[key].abundance += d.abundance;
              });
              return Object.values(latBins).map(d => d.abundance);
            })(),
            x: (() => {
              const latBins = {};
              sampleData.forEach(d => {
                const latBin = Math.round(d.lat * 2) / 2;
                const lonBin = Math.round(d.lon * 2) / 2;
                const key = `${latBin}-${lonBin}`;
                if (!latBins[key]) latBins[key] = { lat: latBin, lon: lonBin, abundance: 0 };
                latBins[key].abundance += d.abundance;
              });
              return Object.values(latBins).map(d => d.lon);
            })(),
            y: (() => {
              const latBins = {};
              sampleData.forEach(d => {
                const latBin = Math.round(d.lat * 2) / 2;
                const lonBin = Math.round(d.lon * 2) / 2;
                const key = `${latBin}-${lonBin}`;
                if (!latBins[key]) latBins[key] = { lat: latBin, lon: lonBin, abundance: 0 };
                latBins[key].abundance += d.abundance;
              });
              return Object.values(latBins).map(d => d.lat);
            })(),
            type: 'scatter',
            mode: 'markers',
            marker: {
              size: 15,
              color: (() => {
                const latBins = {};
                sampleData.forEach(d => {
                  const latBin = Math.round(d.lat * 2) / 2;
                  const lonBin = Math.round(d.lon * 2) / 2;
                  const key = `${latBin}-${lonBin}`;
                  if (!latBins[key]) latBins[key] = { lat: latBin, lon: lonBin, abundance: 0 };
                  latBins[key].abundance += d.abundance;
                });
                return Object.values(latBins).map(d => d.abundance);
              })(),
              colorscale: 'Hot',
              colorbar: { title: 'Total Abundance' }
            }
          }]}
          layout={{
            xaxis: { title: 'Longitude' },
            yaxis: { title: 'Latitude' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
          }}
        />
        <PlotlyChart
          title="Seasonal Abundance Patterns"
          data={['Winter', 'Spring', 'Summer', 'Autumn'].map(season => ({
            x: processedData.seasonalData.filter(d => d.season === season).map(d => d.species),
            y: processedData.seasonalData.filter(d => d.season === season).map(d => d.abundance),
            type: 'box',
            name: season
          }))}
          layout={{
            xaxis: { title: 'Season' },
            yaxis: { title: 'Abundance' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)'
          }}
        />
      </div>
    </div>
  );

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Marine Data Visualizations</h2>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">Advanced Marine Analytics</div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`p-2 rounded-lg transition-colors ${
                currentPage === 1 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-medium text-gray-700">
              Page {currentPage} of 3
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
              disabled={currentPage === 3}
              className={`p-2 rounded-lg transition-colors ${
                currentPage === 3 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {currentPage === 1 && renderPage1()}
      {currentPage === 2 && renderPage2()}
      {currentPage === 3 && renderPage3()}
    </section>
  );
};

export default Visuals;