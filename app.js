let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let taskCount = document.querySelector(".task-count");

// Task icons for variety
const taskIcons = [
    'fas fa-check-circle',
    'fas fa-star',
    'fas fa-heart',
    'fas fa-lightbulb',
    'fas fa-fire',
    'fas fa-gem',
    'fas fa-rocket',
    'fas fa-trophy'
];

function updateTaskCount() {
    const count = ul.children.length;
    taskCount.textContent = `${count} task${count !== 1 ? 's' : ''}`;
}

function getRandomIcon() {
    return taskIcons[Math.floor(Math.random() * taskIcons.length)];
}

// Initialize task count
updateTaskCount();

btn.addEventListener("click", () => {
    let txt = inp.value.trim();
    if (!txt) return; // Don't add empty tasks
    
    // Remove empty state if it exists
    const emptyState = ul.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }
    
    let newli = document.createElement("li");
    newli.classList.add("task-new");
    
    // Create task content
    newli.innerHTML = `
        <div class="task-text">
            <div class="task-icon"><i class="${getRandomIcon()}"></i></div>
            ${txt}
        </div>
        <button class="delete">
            <i class="fas fa-trash"></i>
            Delete
        </button>
    `;
    
    inp.value = "";
    ul.appendChild(newli);
    updateTaskCount();
    
    // Remove the new task animation class after animation completes
    setTimeout(() => {
        newli.classList.remove("task-new");
    }, 2000);
});

// Add Enter key support
inp.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        btn.click();
    }
});

ul.addEventListener("click", function (event) {
    if (event.target.closest(".delete")) {
        let par = event.target.closest("li");
        par.classList.add("task-removing");
        
        setTimeout(() => {
            par.remove();
            updateTaskCount();
            checkEmptyState();
        }, 300);
    }
});

// Show empty state when no tasks
function checkEmptyState() {
    if (ul.children.length === 0) {
        ul.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <i class="fas fa-clipboard-list"></i>
                </div>
                <div class="empty-text">No tasks yet!</div>
                <div class="empty-subtext">Add a task above to get started</div>
            </div>
        `;
    }
}