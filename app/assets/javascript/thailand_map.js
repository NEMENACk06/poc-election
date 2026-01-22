document.addEventListener("DOMContentLoaded", function () {
  // เช็คว่า geodata มาแล้ว
  if (!window.am4geodata_thailandHigh) {
    console.error("am4geodata_thailandHigh not loaded");
    return;
  }

  // amCharts 4
  am4core.ready(function () {
    var chart = am4core.create("chartdiv", am4maps.MapChart);
    chart.geodata = window.am4geodata_thailandHigh; // 👈 มาจากไฟล์ thailandHigh.js:contentReference[oaicite:2]{index=2}
    chart.projection = new am4maps.projections.Miller();

    var polygonSeries = chart.series.push(new am4maps.MapPolygonSeries());
    polygonSeries.useGeodata = true;

    var polygonTemplate = polygonSeries.mapPolygons.template;
    polygonTemplate.tooltipText = "{name}";
    polygonTemplate.fillOpacity = 0.8;

    var hs = polygonTemplate.states.create("hover");
    hs.properties.fillOpacity = 1;
  });
});
