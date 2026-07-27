import React from 'react';

export default function MapaRisco({ scrollWheelZoom }) {
  const geeAppUrl = "https://pmrr-bayeux.projects.earthengine.app/view/pmrrfase1";
  
  return (
    <iframe
      src={geeAppUrl}
      title="PMRR Bayeux - SIG Google Earth Engine"
      className="w-full h-full border-0"
      allow="geolocation"
      loading="lazy"
      style={{ pointerEvents: scrollWheelZoom === false ? 'none' : 'auto' }}
    />
  );
}
