const input = document.getElementById("studentName");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("studentList");

function getCurrentDate() {
    const now = new Date();
    return now.toLocaleString("uz-UZ", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
    }

    function addStudent() {
    const name = input.value.trim();
    if (name === "") {
        alert("Iltimos, ism kiriting!");
        return;
    }

    const li = document.createElement("li");

    const nameEl = document.createElement("span");
    nameEl.textContent = name;

    const timeEl = document.createElement("div");
    timeEl.className = "time";
    timeEl.textContent = `Qo‘shilgan: ${getCurrentDate()}`;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️ Edit";
    editBtn.className = "edit-btn";
    editBtn.addEventListener("click", () => editStudent(nameEl, timeEl));

    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️ O‘chirish";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => li.remove());

    actions.append(editBtn, delBtn);
    li.append(nameEl, timeEl, actions);
    list.appendChild(li);

    input.value = "";
    input.focus();
    }

    function editStudent(nameEl, timeEl) {
    const oldName = nameEl.textContent;
    const newName = prompt("Yangi ismni kiriting:", oldName);
    if (newName && newName.trim() !== "") {
        nameEl.textContent = newName.trim();
        timeEl.textContent = `Tahrirlangan: ${getCurrentDate()} (oldingi: ${oldName})`;
    }
    }

    function clearAll() {
    if (confirm("Haqiqatan ham barcha studentlarni o‘chirmoqchimisiz?")) {
        list.innerHTML = "";
        input.value = "";
        input.focus();
    }
    }

    addBtn.addEventListener("click", addStudent);
    input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") addStudent();
});
clearBtn.addEventListener("click", clearAll);
