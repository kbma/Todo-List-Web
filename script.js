
// Optimise cette fonction addTask pour :
// •    éviter les entrées vides
// •	supprimer les espaces inutiles
// •	afficher une alerte si champ vide

function addTask(taskText) {
    const trimmedTaskText = taskText.trim();
    if (trimmedTaskText === "") {
        alert("Le champ de tâche est vide.");
        return;
    }
    const li = document.createElement("li");
    li.textContent = taskText;
    document.getElementById("taskList").appendChild(li);
}
