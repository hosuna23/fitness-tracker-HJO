
import { useAuth } from "../auth/AuthContext";
import useMutation from "../api/useMutation";

export default function DisplayActivity({ id, name, description }) {
  const { token } = useAuth();

  // Delete mutation 
  const {
    mutate: remove,
    loading: deleting,
    error: deleteError,
  } = useMutation("DELETE", `/activities/${id}`, ["activities"]);

  const onDelete = (e) => {
    e.preventDefault();
   
    remove();
  };

  return (
    <li className="activity-item">
      <p className="activity-name">{name}</p>
      {description ? (
        <p className="activity-desc">{description}</p>
      ) : null}

      {!!token && (
        <div className="activity-actions">
          <button
            className="btn btn-danger"
            onClick={onDelete}
            disabled={deleting}
            aria-label={`Delete activity ${name}`}
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      )}

      {deleteError && (
        <div className="error" role="alert">
          {deleteError}
        </div>
      )}
    </li>
  );
}
