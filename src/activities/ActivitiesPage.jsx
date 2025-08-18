
import { useAuth } from "../auth/AuthContext";
import useQuery from "../api/useQuery";
import useMutation from "../api/useMutation";
import DisplayActivity from "./DisplayActivity";

export default function ActivitiesPage() {
  const { token } = useAuth();

 
  const {
    data: activitiesData,
    loading,
    error,
  } = useQuery("/activities", "activities");

 
  const {
    mutate: addActivity,
    loading: adding,
    error: addError,
  } = useMutation("POST", "/activities", ["activities"]);

  const onAdd = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name")?.trim();
    const description = formData.get("description")?.trim();

    if (!name || !description) return;

    await addActivity({ name, description });
  
    if (!addError) form.reset();
  };


  const activities = Array.isArray(activitiesData) ? activitiesData : [];

  return (
    <main>
      <h1>Activities</h1>
      <p className="subtitle">Browse, add, and manage community activities.</p>

      {/* Add form (only when logged in) */}
      {token && (
        <section className="card">
          <h2>Add a new activity</h2>
          <form onSubmit={onAdd} className="form">
            <label className="field">
              <span>Name</span>
              <input
                name="name"
                type="text"
                required
                placeholder="e.g., Morning Run"
              />
            </label>

            <label className="field">
              <span>Description</span>
              <textarea
                name="description"
                required
                rows={3}
                placeholder="Briefly describe the activity"
              />
            </label>

            <button className="btn" disabled={adding}>
              {adding ? "Adding..." : "Add Activity"}
            </button>

            {addError && (
              <div className="error" role="alert">
                {addError}
              </div>
            )}
          </form>
        </section>
      )}

      {/* Activities list */}
      <section className="list-section">
        {loading && <p>Loading...</p>}
        {error && <p className="error">Sorry! {error}</p>}

        {!loading && !error && (
          <>
            {activities.length === 0 ? (
              <p>No activities yet.</p>
            ) : (
              <ul className="activities-list">
                {activities.map((a) => (
                  <DisplayActivity
                    key={a.id}
                    id={a.id}
                    name={a.name}
                    description={a.description}
                  />
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </main>
  );
}
