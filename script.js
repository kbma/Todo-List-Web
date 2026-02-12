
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
    li.textContent = trimmedTaskText;

    // Bouton Complété
    const completeButton = document.createElement("button");
    completeButton.textContent = "Complété";
    completeButton.onclick = function() {
        li.classList.toggle("done");
    };

    // Bouton Supprimer
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Supprimer";
    deleteButton.onclick = function() {
        deleteTask(this);
    };

    li.appendChild(completeButton);
    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);
}

function deleteTask(element) {
    element.parentElement.remove();
}

// Événement pour le bouton Ajouter
document.getElementById("addButton").addEventListener("click", function() {
    const taskInput = document.getElementById("taskInput");
    addTask(taskInput.value);
    taskInput.value = ""; // Vider le champ après ajout
});

// Permettre l'ajout avec Enter
document.getElementById("taskInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask(this.value);
        this.value = "";
    }
});
