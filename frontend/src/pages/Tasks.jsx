import { useEffect, useState } from "react";
import PageHeader from "../components/layout/PageHeader";
import Panel from "../components/ui/Panel";
import StatusBadge from "../components/ui/StatusBadge";
import { getActiveTasks, getTaskHistory, getTask } from "../api/tasks";

export default function Tasks() {
  const [activeTasks, setActiveTasks] = useState([]);
  const [history, setHistory] = useState([]);
  const [taskId, setTaskId] = useState("");
  const [singleTask, setSingleTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      const active = await getActiveTasks();
      const hist = await getTaskHistory();

      setActiveTasks(active || []);
      setHistory(hist || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();

    const interval = setInterval(() => {
      loadTasks();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchSingleTask = async () => {
    if (!taskId) return;

    try {
      const data = await getTask(taskId);
      setSingleTask(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Task Monitor"
        subtitle="Monitor active ML and forecasting jobs"
      />

      <div className="grid grid-2">
        <Panel title="Active Tasks">
          {loading ? (
            <div className="empty-state">Loading tasks...</div>
          ) : activeTasks.length === 0 ? (
            <div className="empty-state">
              No active tasks — all workers idle
            </div>
          ) : (
            <div className="stack">
              {activeTasks.map((task, index) => (
                <div key={index} className="task-card">
                  <div className="task-top">
                    <div>
                      <h3>{task.task_type || "TASK"}</h3>
                      <p>{task.route_id || "Unknown Route"}</p>
                    </div>

                    <StatusBadge
                      status={task.status || "RUNNING"}
                    />
                  </div>

                  <div className="task-id">
                    {task.task_id}
                  </div>

                  <div className="progress">
                    <div className="progress-bar" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>

        <Panel title="Single Task Lookup">
          <div className="lookup-box">
            <input
              type="text"
              placeholder="Paste task id..."
              value={taskId}
              onChange={(e) => setTaskId(e.target.value)}
              className="input"
            />

            <button
              className="primary-btn"
              onClick={fetchSingleTask}
            >
              Fetch
            </button>
          </div>

          {singleTask && (
            <div className="single-task-card">
              <div className="task-top">
                <div>
                  <h3>{singleTask.task_type}</h3>
                  <p>{singleTask.route_id}</p>
                </div>

                <StatusBadge status={singleTask.status} />
              </div>

              <pre className="json-box">
                {JSON.stringify(singleTask, null, 2)}
              </pre>
            </div>
          )}
        </Panel>
      </div>

      <Panel title="Task History">
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Type</th>
                <th>Route</th>
                <th>Status</th>
                <th>Started</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {history.map((task, index) => (
                <tr key={index}>
                  <td>{task.task_id}</td>
                  <td>{task.task_type}</td>
                  <td>{task.route_id}</td>
                  <td>
                    <StatusBadge status={task.status} />
                  </td>
                  <td>{task.started_at || "-"}</td>
                  <td>{task.duration || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}