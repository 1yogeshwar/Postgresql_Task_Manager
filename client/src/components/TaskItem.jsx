const TaskItem = ({ task, onUpdate, onDelete }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'in-progress':
        return 'status-progress';
      default:
        return 'status-pending';
    }
  };

  const handleStatusChange = (newStatus) => {
    onUpdate(task.id, { ...task, status: newStatus });
  };

  return (
    <div className="task-item">
      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <span className={`status-badge ${getStatusClass(task.status)}`}>
          {task.status}
        </span>
      </div>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          className="status-select"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button onClick={() => onDelete(task.id)} className="btn-delete">
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;