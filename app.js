const form = document.getElementById("workout-form");
const exerciseIdInput = document.getElementById("exercise-id");
const nameInput = document.getElementById("name");
const muscleInput = document.getElementById("muscle");
const setsInput = document.getElementById("sets");
const repsInput = document.getElementById("reps");
const weightInput = document.getElementById("weight");
const exerciseList = document.getElementById("exercise-list");
const searchInput = document.getElementById("search");
const filterMuscle = document.getElementById("filter-muscle");

let exercises = JSON.parse(localStorage.getItem("exercises")) || [];

function saveToLocalStorage() {
  localStorage.setItem("exercises", JSON.stringify(exercises));
}

function renderExercises() {
  const searchText = searchInput.value.toLowerCase();
  const selectedMuscle = filterMuscle.value;

  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchText);
    const matchesMuscle =
      selectedMuscle === "Todos" || exercise.muscle === selectedMuscle;

    return matchesSearch && matchesMuscle;
  });

  exerciseList.innerHTML = "";

  if (filteredExercises.length === 0) {
    exerciseList.innerHTML = "<p>No hay ejercicios para mostrar.</p>";
    return;
  }

  filteredExercises.forEach(exercise => {
    const card = document.createElement("div");
    card.classList.add("card");
    if (exercise.done) card.classList.add("done");

    card.innerHTML = `
      <h3>${exercise.name}</h3>
      <p><strong>Músculo:</strong> ${exercise.muscle}</p>
      <p><strong>Series:</strong> ${exercise.sets}</p>
      <p><strong>Repeticiones:</strong> ${exercise.reps}</p>
      <p><strong>Peso:</strong> ${exercise.weight} kg</p>
      <p><strong>Estado:</strong> ${exercise.done ? "Hecho" : "Pendiente"}</p>
      <div class="card-actions">
        <button class="done-btn" onclick="toggleDone('${exercise.id}')">
          ${exercise.done ? "Desmarcar" : "Completar"}
        </button>
        <button class="edit-btn" onclick="editExercise('${exercise.id}')">Editar</button>
        <button class="delete-btn" onclick="deleteExercise('${exercise.id}')">Eliminar</button>
      </div>
    `;

    exerciseList.appendChild(card);
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const id = exerciseIdInput.value;
  const newExercise = {
    id: id || Date.now().toString(),
    name: nameInput.value.trim(),
    muscle: muscleInput.value,
    sets: setsInput.value,
    reps: repsInput.value,
    weight: weightInput.value,
    done: false
  };

  if (id) {
    const index = exercises.findIndex(exercise => exercise.id === id);
    newExercise.done = exercises[index].done;
    exercises[index] = newExercise;
  } else {
    exercises.push(newExercise);
  }

  saveToLocalStorage();
  renderExercises();
  form.reset();
  exerciseIdInput.value = "";
});

function editExercise(id) {
  const exercise = exercises.find(exercise => exercise.id === id);

  exerciseIdInput.value = exercise.id;
  nameInput.value = exercise.name;
  muscleInput.value = exercise.muscle;
  setsInput.value = exercise.sets;
  repsInput.value = exercise.reps;
  weightInput.value = exercise.weight;
}

function deleteExercise(id) {
  exercises = exercises.filter(exercise => exercise.id !== id);
  saveToLocalStorage();
  renderExercises();
}

function toggleDone(id) {
  exercises = exercises.map(exercise => {
    if (exercise.id === id) {
      return { ...exercise, done: !exercise.done };
    }
    return exercise;
  });

  saveToLocalStorage();
  renderExercises();
}

searchInput.addEventListener("input", renderExercises);
filterMuscle.addEventListener("change", renderExercises);

renderExercises();