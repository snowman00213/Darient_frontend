import { useQuery } from "@tanstack/react-query";
import Alert from "../components/Alert";
import { fetchTelemetry } from "../lib/api";
import { getErrorMessage } from "../lib/apiClient";

export default function AdminTelemetryPage() {
  const q = useQuery({
    queryKey: ["telemetria"],
    queryFn: fetchTelemetry,
    refetchInterval: 3000, // real-time-ish via polling
  });

  return (
    <div className="stack">
      <h1>Admin Telemetría (Bonus)</h1>

      {q.isLoading && <div className="card">Loading telemetry...</div>}
      {q.isError && <Alert title="Error" message={getErrorMessage(q.error)} />}

      {q.data && (
        <div className="card">
          <div className="muted" style={{ marginBottom: 8 }}>
            This expects <code>GET /telemetria</code>. If your backend uses
            another endpoint, update <code>fetchTelemetry()</code>.
          </div>
          <pre className="pre">{JSON.stringify(q.data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
