// ======================================
// 1. DATE AND CLOCK
// ======================================

function updateDateTime() {

    const now = new Date();

    const dateElement = document.getElementById("date");
    const clockElement = document.getElementById("clock");

    dateElement.textContent = now.toDateString();

    clockElement.textContent = now.toLocaleTimeString();

}

updateDateTime();

setInterval(updateDateTime, 1000);


// ======================================
// 2. LOCAL STORAGE HELPER
// ======================================

function loadData(key) {

    try {

        const data = localStorage.getItem(key);

        return data ? JSON.parse(data) : [];

    } catch (error) {

        return [];

    }

}


// ======================================
// 3. TASK MANAGER
// ======================================

let tasks = loadData("studentTasks");

function saveTasks() {

    localStorage.setItem("studentTasks", JSON.stringify(tasks));

}

function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");

        const label = document.createElement("label");
        label.className = "task-label";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            tasks[index].completed = checkbox.checked;

            saveTasks();
            displayTasks();
            updateProgress();
            updateReport();

        });

        const span = document.createElement("span");

        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        label.appendChild(checkbox);
        label.appendChild(span);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();
            updateProgress();
            updateReport();

        };

        li.appendChild(label);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    updateProgress();

}

function addTask() {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");

        return;

    }

    tasks.push({

        text: taskText,
        completed: false

    });

    saveTasks();

    input.value = "";

    displayTasks();
    updateReport();

}

document.getElementById("taskInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


function updateProgress() {

    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;

    const total = tasks.length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progress").textContent =
        completed + " / " + total + " tasks completed";

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("percentage").textContent =
        percentage + "%";

}


// ======================================
// 4. STUDY TIMER
// ======================================

let timeLeft = 25 * 60;

let timerInterval = null;

function displayTimer() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =

        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

}


function startTimer() {

    if (timerInterval !== null) {
        return;
    }

    if (timeLeft <= 0) {
        return;
    }

    timerInterval = setInterval(function() {

        timeLeft--;

        displayTimer();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            timerInterval = null;

            alert("Study session completed! Great work!");

        }

    }, 1000);

}


function pauseTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

}


function resetTimer() {

    pauseTimer();

    timeLeft = 25 * 60;

    displayTimer();

}

displayTimer();


// ======================================
// 5. MOTIVATIONAL QUOTES
// ======================================

const quotes = [

    "Small steps every day lead to big results.",

    "Believe in yourself and keep learning.",

    "Your future is created by what you do today.",

    "Consistency is the key to success.",

    "Dream big. Work hard. Stay focused.",

    "Never stop learning because life never stops teaching.",

    "Every expert was once a beginner.",

    "Success starts with self-discipline.",

    "Focus on progress, not perfection.",

    "Your efforts today will become your achievements tomorrow."

];


function newQuote() {

    const randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").textContent =
        quotes[randomIndex];

}


// ======================================
// 6. SUBJECT TRACKER
// ======================================

let subjects = loadData("studentSubjects");


function saveSubjects() {

    localStorage.setItem("studentSubjects", JSON.stringify(subjects));

}


function displaySubjects() {

    const subjectList = document.getElementById("subjectList");

    subjectList.innerHTML = "";

    subjects.forEach(function(subject, index) {

        const li = document.createElement("li");

        const span = document.createElement("span");

        span.textContent = subject;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            subjects.splice(index, 1);

            saveSubjects();

            displaySubjects();

            updateReport();

        };

        li.appendChild(span);
        li.appendChild(deleteButton);

        subjectList.appendChild(li);

    });

}


function addSubject() {

    const input = document.getElementById("subjectInput");

    const subjectName = input.value.trim();

    if (subjectName === "") {

        alert("Please enter a subject!");

        return;

    }

    const alreadyExists = subjects.some(function(subject) {

        return subject.toLowerCase() === subjectName.toLowerCase();

    });

    if (alreadyExists) {

        alert("This subject already exists!");

        return;

    }

    subjects.push(subjectName);

    saveSubjects();

    input.value = "";

    displaySubjects();

    updateReport();

}


document.getElementById("subjectInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addSubject();
    }

});


// ======================================
// 7. STUDY HOURS TRACKER
// ======================================

let studyRecords = loadData("studentStudyRecords");


function saveStudyRecords() {

    localStorage.setItem(
        "studentStudyRecords",
        JSON.stringify(studyRecords)
    );

}


function displayStudyHours() {

    const hoursList = document.getElementById("hoursList");

    hoursList.innerHTML = "";

    let total = 0;

    studyRecords.forEach(function(record, index) {

        total += record.hours;

        const li = document.createElement("li");

        const span = document.createElement("span");

        span.textContent =
            record.subject + " - " + record.hours + " hours";

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            studyRecords.splice(index, 1);

            saveStudyRecords();

            displayStudyHours();

            updateReport();

        };

        li.appendChild(span);
        li.appendChild(deleteButton);

        hoursList.appendChild(li);

    });

    document.getElementById("totalHours").textContent =
        Number(total.toFixed(2));

}


function addStudyHours() {

    const subjectInput = document.getElementById("hoursSubject");

    const hoursInput = document.getElementById("hoursInput");

    const subject = subjectInput.value.trim();

    const hours = Number(hoursInput.value);

    if (subject === "" || hoursInput.value === "") {

        alert("Please enter subject and study hours!");

        return;

    }

    if (!Number.isFinite(hours) || hours <= 0) {

        alert("Please enter valid study hours!");

        return;

    }

    studyRecords.push({

        subject: subject,
        hours: hours

    });

    saveStudyRecords();

    subjectInput.value = "";

    hoursInput.value = "";

    displayStudyHours();

    updateReport();

}


document.getElementById("hoursInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addStudyHours();
    }

});


// ======================================
// 8. STUDY REPORT
// ======================================

function updateReport() {

    const completedTasks = tasks.filter(function(task) {

        return task.completed;

    }).length;

    const totalHours = studyRecords.reduce(function(total, record) {

        return total + record.hours;

    }, 0);


    document.getElementById("reportTasks").textContent =
        completedTasks;

    document.getElementById("reportSubjects").textContent =
        subjects.length;

    document.getElementById("reportHours").textContent =
        Number(totalHours.toFixed(2));


    // SUBJECT-WISE CHART

    const chart = document.getElementById("weeklyChart");

    chart.innerHTML = "";

    const subjectHours = {};

    studyRecords.forEach(function(record) {

        if (!subjectHours[record.subject]) {

            subjectHours[record.subject] = 0;

        }

        subjectHours[record.subject] += record.hours;

    });


    const entries = Object.entries(subjectHours);

    if (entries.length === 0) {

        chart.textContent = "No study hours recorded yet.";

        return;

    }

    const maximum = Math.max(
        ...entries.map(function(entry) {
            return entry[1];
        })
    );


    entries.forEach(function(entry) {

        const subject = entry[0];

        const hours = entry[1];

        const percentage = (hours / maximum) * 100;

        const row = document.createElement("div");

        row.className = "chart-row";


        const label = document.createElement("div");

        label.className = "chart-label";


        const name = document.createElement("span");

        name.textContent = subject;


        const value = document.createElement("span");

        value.textContent = Number(hours.toFixed(2)) + " hours";


        label.appendChild(name);

        label.appendChild(value);


        const track = document.createElement("div");

        track.className = "chart-track";


        const fill = document.createElement("div");

        fill.className = "chart-fill";

        fill.style.width = percentage + "%";


        track.appendChild(fill);

        row.appendChild(label);

        row.appendChild(track);

        chart.appendChild(row);

    });

}


// ======================================
// 9. STUDENT PROFILE
// ======================================

let studentProfile = loadData("studentProfileData");

if (!studentProfile || Array.isArray(studentProfile) || typeof studentProfile !== "object") {

    studentProfile = {};

}


function saveProfile() {

    localStorage.setItem(
        "studentProfileData",
        JSON.stringify(studentProfile)
    );

}


function displayProfile() {

    const nameElement = document.getElementById("profileName");

    const collegeElement = document.getElementById("profileCollege");

    const branchElement = document.getElementById("profileBranch");

    const avatarElement = document.getElementById("profileAvatar");


    nameElement.textContent =
        studentProfile.name || "Student Name";

    collegeElement.textContent =
        studentProfile.college || "College Name";

    branchElement.textContent =
        studentProfile.branch || "CSE | Student";


    avatarElement.textContent =
        (studentProfile.name || "S").charAt(0).toUpperCase();

}


function editProfile() {

    const name = prompt(
        "Enter your name:",
        studentProfile.name || ""
    );

    if (name === null) {
        return;
    }

    const college = prompt(
        "Enter your college name:",
        studentProfile.college || ""
    );

    if (college === null) {
        return;
    }

    const branch = prompt(
        "Enter your branch:",
        studentProfile.branch || ""
    );

    if (branch === null) {
        return;
    }


    studentProfile.name = name.trim() || "Student Name";

    studentProfile.college = college.trim() || "College Name";

    studentProfile.branch = branch.trim() || "CSE | Student";


    saveProfile();

    displayProfile();

}


// ======================================
// 10. PROFILE PICTURE UPLOAD
// ======================================

function displayProfilePicture() {

    const image = document.getElementById("profileImage");

    const avatar = document.getElementById("profileAvatar");


    if (studentProfile.picture) {

        image.src = studentProfile.picture;

        image.style.display = "block";

        avatar.style.display = "none";

    } else {

        image.style.display = "none";

        avatar.style.display = "flex";

    }

}


function uploadProfilePicture() {

    const input = document.getElementById("profileUpload");

    const file = input.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {

        alert("Please select an image file.");

        input.value = "";

        return;

    }

    if (file.size > 2 * 1024 * 1024) {

        alert("Please select an image smaller than 2 MB.");

        input.value = "";

        return;

    }


    const reader = new FileReader();

    reader.onload = function(event) {

        studentProfile.picture = event.target.result;

        saveProfile();

        displayProfilePicture();

    };

    reader.readAsDataURL(file);

}


// ======================================
// 11. CALENDAR AND DAILY PLANNER
// ======================================

let events = loadData("studentEvents");


function saveEvents() {

    localStorage.setItem(
        "studentEvents",
        JSON.stringify(events)
    );

}


function displayEvents() {

    const eventList = document.getElementById("eventList");

    eventList.innerHTML = "";


    if (events.length === 0) {

        const li = document.createElement("li");

        li.textContent = "No upcoming events. Add your first event!";

        eventList.appendChild(li);

        return;

    }


    // Sort events by date

    const sortedEvents = [...events].sort(function(a, b) {

        return a.date.localeCompare(b.date);

    });


    sortedEvents.forEach(function(event) {

        const li = document.createElement("li");

        const details = document.createElement("div");


        const title = document.createElement("span");

        title.textContent = event.title;


        const date = document.createElement("p");

        date.className = "event-date";

        date.textContent = event.date;


        details.appendChild(title);

        details.appendChild(date);


        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";


        deleteButton.onclick = function() {

            events = events.filter(function(item) {

                return item.id !== event.id;

            });

            saveEvents();

            displayEvents();

        };


        li.appendChild(details);

        li.appendChild(deleteButton);

        eventList.appendChild(li);

    });

}


function addEvent() {

    const eventInput = document.getElementById("eventInput");

    const eventDate = document.getElementById("eventDate");


    const title = eventInput.value.trim();

    const date = eventDate.value;


    if (title === "" || date === "") {

        alert("Please enter event name and date!");

        return;

    }


    events.push({

        id: Date.now() + Math.random(),

        title: title,

        date: date

    });


    saveEvents();

    displayEvents();


    eventInput.value = "";

    eventDate.value = "";

}


document.getElementById("eventInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addEvent();

    }

});


// ======================================
// 12. INITIALIZE ALL FEATURES
// ======================================

displayTasks();

displayTimer();

displaySubjects();

displayStudyHours();

updateReport();

displayProfile();

displayProfilePicture();

displayEvents();
