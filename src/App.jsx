import { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./App.css";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    from: "",
    to: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generatePDF = () => {
    const input = document.getElementById("itinerary");
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "pt", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("itinerary.pdf");
    });
  };

  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <div className="logo">✈️ Vigovia</div>
        <h1>Travel Itinerary</h1>
      </header>

      {/* Main Content */}
      <div className="main">
        {/* Form Section */}
        <div className="form-section">
          <h2>Trip Details</h2>
          <form>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="text"
              name="from"
              placeholder="From"
              value={formData.from}
              onChange={handleChange}
            />
            <input
              type="text"
              name="to"
              placeholder="To"
              value={formData.to}
              onChange={handleChange}
            />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
            <button type="button" onClick={generatePDF}>
              Get Itinerary
            </button>
          </form>
        </div>

        {/* Preview Section */}
        <div id="itinerary" className="preview-section">
          <div className="preview-header">
            <div className="logo">✈️ Vigovia</div>
            <h2>Travel Itinerary</h2>
          </div>
          <div className="preview-card">
            <div className="field">
              <span className="label">Name:</span>
              <span className="value">{formData.name || "-"}</span>
            </div>
            <div className="field">
              <span className="label">Email:</span>
              <span className="value">{formData.email || "-"}</span>
            </div>
            <div className="field">
              <span className="label">From:</span>
              <span className="value">{formData.from || "-"}</span>
            </div>
            <div className="field">
              <span className="label">To:</span>
              <span className="value">{formData.to || "-"}</span>
            </div>
            <div className="field">
              <span className="label">Date:</span>
              <span className="value">{formData.date || "-"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
