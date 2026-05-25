import { useState } from "react";
import PageHeader from "../components/layout/PageHeader";
import Panel from "../components/ui/Panel";
import { downloadTrafficReport } from "../api/reports";

export default function Reports() {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    try {
      setLoading(true);

      const response = await downloadTrafficReport();

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "traffic_analytics_report.xlsx";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Reports"
        subtitle="Download full traffic analytics reports"
      />

      <div className="reports-wrapper">
        <Panel title="Traffic Analytics Report">
          <div className="report-card">
            <div className="report-icon">📊</div>

            <h2>Traffic Analytics Report</h2>

            <p>
              Full historical traffic dataset with
              analytics summary and congestion
              breakdown.
            </p>

            <div className="report-meta">
              <div>
                <span>Format</span>
                <strong>.xlsx</strong>
              </div>

              <div>
                <span>Generated</span>
                <strong>On Demand</strong>
              </div>
            </div>

            <button
              className="primary-btn"
              onClick={handleDownload}
              disabled={loading}
            >
              {loading
                ? "Preparing download..."
                : "Download Report"}
            </button>

            <div className="info-box">
              <p>
                Includes:
              </p>

              <ul>
                <li>Historical traffic data</li>
                <li>Forecast summaries</li>
                <li>Peak hour analysis</li>
                <li>Route comparisons</li>
                <li>Congestion metrics</li>
              </ul>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}