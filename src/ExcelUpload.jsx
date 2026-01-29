import { useState } from "react";
import axios from "axios";

function ExcelUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError("");
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select an Excel file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/upload-excel", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Excel uploaded successfully");
      setFile(null);
    } catch (err) {
      setError("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Excel Upload</h2>
        <p style={styles.subtitle}>
          Upload an Excel file containing multiple sheets
        </p>

        <label style={styles.fileBox}>
          <input
            type="file"
            accept=".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
          {file ? file.name : "Choose Excel File"}
        </label>

        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            ...styles.button,
            ...(loading ? styles.buttonDisabled : {}),
          }}
        >
          {loading ? "Uploading..." : "Upload Excel"}
        </button>

        {error && <p style={styles.error}>{error}</p>}
      </div>
    </div>
  );
}

export default ExcelUpload;

/* 👇 ADD THIS BELOW export */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: 380,
    background: "#ffffff",
    padding: 30,
    borderRadius: 12,
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    marginBottom: 5,
    color: "#1f2937",
  },
  subtitle: {
    marginBottom: 20,
    color: "#6b7280",
    fontSize: 14,
  },
  fileBox: {
    display: "block",
    padding: "12px 16px",
    border: "2px dashed #c7d2fe",
    borderRadius: 8,
    cursor: "pointer",
    color: "#4f46e5",
    marginBottom: 20,
    fontSize: 14,
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#4f46e5",
    color: "#ffffff",
    border: "none",
    borderRadius: 8,
    fontSize: 16,
    cursor: "pointer",
  },
  buttonDisabled: {
    background: "#a5b4fc",
    cursor: "not-allowed",
  },
  error: {
    marginTop: 15,
    color: "#dc2626",
    fontSize: 14,
  },
};
