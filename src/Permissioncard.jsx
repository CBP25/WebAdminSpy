import React, { useState, useEffect } from "react";
import "./PermissionCard.scss";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";


const PermissionCard = ({ permission, onDelete }) => {
  const [selectedImg, setSelectedImg] = useState(null);
  const [showSMS, setShowSMS] = useState(false);
  const [showCalls, setShowCalls] = useState(false);
  const [smsPage, setSmsPage] = useState(1);
  const [callsPage, setCallsPage] = useState(1);
  const [address, setAddress] = useState(null);


  const smsPerPage = 10;
  const callsPerPage = 10;

  const paginatedSMS = permission.smsList?.slice(
    (smsPage - 1) * smsPerPage,
    smsPage * smsPerPage
  );

  const paginatedCalls = permission.callLogs?.slice(
    (callsPage - 1) * callsPerPage,
    callsPage * callsPerPage
  );

  const smsPages = Math.ceil((permission.smsList?.length || 0) / smsPerPage);
  const callPages = Math.ceil((permission.callLogs?.length || 0) / callsPerPage);
  useEffect(() => {
  if (permission.location?.lat && permission.location?.lon) {
    const fetchAddress = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${permission.location.lat}&lon=${permission.location.lon}&format=json`
        );
        const data = await res.json();
        setAddress(data.display_name); // full formatted address
      } catch (err) {
        console.error("Error fetching address:", err);
      }
    };
    fetchAddress();
  }
}, [permission.location]);

  // 📍 map setup
  const mapContainerStyle = {
    width: "100%",
    height: "300px",
    borderRadius: "8px",
    marginBottom: "1rem",
  };

  const center = {
    lat: Number(permission.location?.lat) || 0,
    lng: Number(permission.location?.lon) || 0,
  };

  return (
    <div className="permission-card">
      <h2>Location</h2>
      <p>
        Coordinates: (Lat = {permission.location?.lat?permission.location?.lat: "No Latitude" } | Long = {permission.location?.lon?permission.location?.lon:"No Longtitude"} )<br />  Address: {address ? address : "No Address Found"}
      </p>
      
      {permission.location?.lat && permission.location?.lon ? (
        <MapContainer
          center={[permission.location.lat, permission.location.lon]}
          zoom={14}
          style={{ height: "300px", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[permission.location.lat, permission.location.lon]}>
            <Popup>
              Lat: {permission.location.lat}, Lon: {permission.location.lon}
            </Popup>
          </Marker>
        </MapContainer>
      ) : (
        <p>No location available</p>
      )}

      {/* SMS Collapsible */}
      <h2 onClick={() => setShowSMS(!showSMS)} className="collapsible">
        SMS {showSMS ? "▲" : "▼"}
      </h2>
      {showSMS && (
        <div className="collapsible-content">
          <table>
            <thead>
              <tr>
                <th>Phone Number</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {paginatedSMS?.map((sms, i) => (
                <tr key={i}>
                  <td>{sms.address}</td>
                  <td>{sms.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {smsPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setSmsPage((p) => Math.max(p - 1, 1))}
                disabled={smsPage === 1}
              >
                Prev
              </button>
              <span>
                {smsPage} / {smsPages}
              </span>
              <button
                onClick={() => setSmsPage((p) => Math.min(p + 1, smsPages))}
                disabled={smsPage === smsPages}
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Call Logs Collapsible */}
      <h2 onClick={() => setShowCalls(!showCalls)} className="collapsible">
        Call Logs {showCalls ? "▲" : "▼"}
      </h2>
      {showCalls && (
        <div className="collapsible-content">
          <table>
            <thead>
              <tr>
                <th>Phone Number</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCalls?.map((log, i) => (
                <tr key={i}>
                  <td>{log.number}</td>
                  <td>{log.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {callPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setCallsPage((p) => Math.max(p - 1, 1))}
                disabled={callsPage === 1}
              >
                Prev
              </button>
              <span>
                {callsPage} / {callPages}
              </span>
              <button
                onClick={() => setCallsPage((p) => Math.min(p + 1, callPages))}
                disabled={callsPage === callPages}
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Gallery */}
      <h2>Gallery</h2>
      <div className="gallery">
        {permission.galleryImages?.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`gallery-${i}`}
            onClick={() => setSelectedImg(img)}
          />
        ))}
      </div>

      <button onClick={() => onDelete(permission._id)}>Delete</button>

      {/* Modal */}
      {selectedImg && (
        <div className="modal" onClick={() => setSelectedImg(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImg} alt="expanded" />
            <a
              href={selectedImg}
              download="gallery-image.jpg"
              className="download-btn"
            >
              Download
            </a>
            <button
              className="close-btn"
              onClick={() => setSelectedImg(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PermissionCard;
