"use client";

import Layout from "../components/Layout";
import Button from "../components/Button";
import { useState } from "react";

export default function SellPage() {
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");

  const estimatedReward = (parseInt(quantity) || 0) * 3000; // Assuming 1L = Rp 3,000

  const handleSubmit = () => {
    if (quantity && location) {
      alert(`✅ Sukses! ${quantity}L dari ${location} siap diambil`);
      setQuantity("");
      setLocation("");
    } else {
      alert("⚠️ Lengkapi semua data terlebih dahulu");
    }
  };

  return (
    <Layout
      title="💰 Jual Minyak Jelantah"
      subtitle="Dapatkan reward dengan menjual minyak bekas pakai Anda"
    >
      {/* Form Section */}
      <div
        style={{
          background: "white",
          borderRadius: "14px",
          padding: "20px",
          marginBottom: "24px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          border: "1px solid #f0f0f0",
        }}
      >
        {/* Quantity Input */}
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              fontSize: "14px",
              color: "#1F2937",
            }}
          >
            📏 Jumlah Minyak (Liter)
          </label>
          <input
            type="number"
            placeholder="Contoh: 5"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              fontSize: "16px",
              boxSizing: "border-box",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* Location Input */}
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              fontSize: "14px",
              color: "#1F2937",
            }}
          >
            📍 Lokasi Pengambilan
          </label>
          <input
            type="text"
            placeholder="Contoh: Jakarta Selatan"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              fontSize: "16px",
              boxSizing: "border-box",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* Reward Preview */}
        {quantity && (
          <div
            style={{
              background: "#ECFDF5",
              border: "1px solid #A7F3D0",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "16px",
            }}
          >
            <p style={{ margin: 0, fontSize: "14px", color: "#065F46" }}>
              <strong>Estimasi Reward:</strong>
            </p>
            <p
              style={{
                margin: "4px 0 0 0",
                fontSize: "20px",
                fontWeight: "700",
                color: "#0F7B48",
              }}
            >
              Rp {estimatedReward.toLocaleString("id-ID")}
            </p>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <div style={{ marginBottom: "24px" }} onClick={handleSubmit}>
        <Button text="✅ Submit Minyak" />
      </div>

      {/* Info Section */}
      <div
        style={{
          background: "white",
          borderRadius: "14px",
          padding: "16px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          border: "1px solid #f0f0f0",
        }}
      >
        <h3
          style={{
            margin: "0 0 12px 0",
            fontSize: "14px",
            fontWeight: "600",
            color: "#1F2937",
          }}
        >
          ℹ️ Info Harga
        </h3>
        <ul
          style={{
            margin: 0,
            paddingLeft: "20px",
            color: "#6B7280",
            fontSize: "14px",
            lineHeight: "1.6",
          }}
        >
          <li>1 Liter = Rp 3.000</li>
          <li>Bonus referral 5% per teman</li>
          <li>Pengambilan gratis dalam kota</li>
          <li>Dana bisa dicairkan dalam 7 hari</li>
        </ul>
      </div>
    </Layout>
  );
}
