
import { lazy, Suspense } from "react";
import { useParams, Link } from "react-router-dom";
import { exercises } from "../data/exercises";

// Discover all exercise components
const exerciseModules = import.meta.glob(
  "../exercises/*/Exercise.jsx"
);

// Create lazy components outside render
const exerciseComponents = Object.fromEntries(
  Object.entries(exerciseModules).map(([path, loader]) => {
    const slug = path.split("/")[2];
    return [slug, lazy(loader)];
  })
);

export default function ExercisePage() {
  const { slug } = useParams();

  const exercise = exercises.find(
    (item) => item.slug === slug
  );

  if (!exercise) {
    return (
      <main>
        <h2>Exercise not found</h2>
        <Link to="/">Back to dashboard</Link>
      </main>
    );
  }

  const ExerciseComponent = exerciseComponents[slug];

  return (
    <main className="exercise-page">
      <Link to="/">← Back to exercises</Link>

      <h1>{exercise.title}</h1>

      <p>Difficulty: {exercise.level}</p>

      <hr />

      {ExerciseComponent ? (
        <Suspense fallback={<p>Loading exercise...</p>}>
          <ExerciseComponent />
        </Suspense>
      ) : (
        <p>
          Exercise not implemented yet.
          Create Exercise.jsx in this exercise folder.
        </p>
      )}
    </main>
  );
}
