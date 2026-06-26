// --- 50 STUDENTS DATA ---
const generatedStudents = [
    { id: 101, name: "mohsin khan", roll: "9-01", class: "Class 9", username: "std1" },
    { id: 102, name: "Zeeshan mushtaq", roll: "9-02", class: "Class 9", username: "std2" },
    { id: 103, name: "Sara Ahmed", roll: "9-03", class: "Class 9", username: "std3" },
    { id: 104, name: "shayan umar", roll: "9-04", class: "Class 9", username: "std4" },
    { id: 105, name: "Bilal Sheikh", roll: "9-05", class: "Class 9", username: "std5" },
    { id: 106, name: "Zainab Malik", roll: "9-06", class: "Class 9", username: "std6" },
    { id: 107, name: "Haseeb khan", roll: "9-07", class: "Class 9", username: "std7" },
    { id: 108, name: "Ayesha Noor", roll: "9-08", class: "Class 9", username: "std8" },
    { id: 109, name: "Hamza Ali", roll: "9-09", class: "Class 9", username: "std9" },
    { id: 110, name: "Hira Mani", roll: "9-10", class: "Class 9", username: "std10" },
    { id: 111, name: "Kashif", roll: "9-11", class: "Class 9", username: "std11" },
    { id: 112, name: "Sana Javed", roll: "9-12", class: "Class 9", username: "std12" },
    // Class 10
    { id: 113, name: "Fahad", roll: "10-01", class: "Class 10", username: "std13" },
    { id: 114, name: "Mahira", roll: "10-02", class: "Class 10", username: "std14" },
    { id: 115, name: "Fawad", roll: "10-03", class: "Class 10", username: "std15" },
    { id: 116, name: "Sajal", roll: "10-04", class: "Class 10", username: "std16" },
    { id: 117, name: "Ahad", roll: "10-05", class: "Class 10", username: "std17" },
    { id: 118, name: "Kubra", roll: "10-06", class: "Class 10", username: "std18" },
    { id: 119, name: "Yasir", roll: "10-07", class: "Class 10", username: "std19" },
    { id: 120, name: "Iqra", roll: "10-08", class: "Class 10", username: "std20" },
    { id: 121, name: "Farhan", roll: "10-09", class: "Class 10", username: "std21" },
    { id: 122, name: "Urwa", roll: "10-10", class: "Class 10", username: "std22" },
    { id: 123, name: "Mawra", roll: "10-11", class: "Class 10", username: "std23" },
    { id: 124, name: "Humayun", roll: "10-12", class: "Class 10", username: "std24" },
    // ICS 1
    { id: 125, name: "Babar", roll: "ICS1-01", class: "ICS 1", username: "std25" },
    { id: 126, name: "Shaheen", roll: "ICS1-02", class: "ICS 1", username: "std26" },
    { id: 127, name: "Rizwan", roll: "ICS1-03", class: "ICS 1", username: "std27" },
    { id: 128, name: "Shadab", roll: "ICS1-04", class: "ICS 1", username: "std28" },
    { id: 129, name: "Haris", roll: "ICS1-05", class: "ICS 1", username: "std29" },
    { id: 130, name: "Naseem", roll: "ICS1-06", class: "ICS 1", username: "std30" },
    { id: 131, name: "Hassan", roll: "ICS1-07", class: "ICS 1", username: "std31" },
    { id: 132, name: "Imad", roll: "ICS1-08", class: "ICS 1", username: "std32" },
    { id: 133, name: "Fakhar", roll: "ICS1-09", class: "ICS 1", username: "std33" },
    { id: 134, name: "Sarfaraz", roll: "ICS1-10", class: "ICS 1", username: "std34" },
    { id: 135, name: "Shoaib", roll: "ICS1-11", class: "ICS 1", username: "std35" },
    { id: 136, name: "Wahab", roll: "ICS1-12", class: "ICS 1", username: "std36" },
    { id: 137, name: "Amir", roll: "ICS1-13", class: "ICS 1", username: "std37" },
    // ICS 2
    { id: 138, name: "Atif", roll: "ICS2-01", class: "ICS 2", username: "std38" },
    { id: 139, name: "Ali Z", roll: "ICS2-02", class: "ICS 2", username: "std39" },
    { id: 140, name: "Rahat", roll: "ICS2-03", class: "ICS 2", username: "std40" },
    { id: 141, name: "Momina", roll: "ICS2-04", class: "ICS 2", username: "std41" },
    { id: 142, name: "Aima", roll: "ICS2-05", class: "ICS 2", username: "std42" },
    { id: 143, name: "Asim", roll: "ICS2-06", class: "ICS 2", username: "std43" },
    { id: 144, name: "Talha", roll: "ICS2-07", class: "ICS 2", username: "std44" },
    { id: 145, name: "Anjum", roll: "ICS2-08", class: "ICS 2", username: "std45" },
    { id: 146, name: "Yunus", roll: "ICS2-09", class: "ICS 2", username: "std46" },
    { id: 147, name: "Kaifi", roll: "ICS2-10", class: "ICS 2", username: "std47" },
    { id: 148, name: "Sethi", roll: "ICS2-11", class: "ICS 2", username: "std48" },
    { id: 149, name: "Shae", roll: "ICS2-12", class: "ICS 2", username: "std49" },
    { id: 150, name: "Abida", roll: "ICS2-13", class: "ICS 2", username: "std50" }
];

const defaultUsers = [
    { name: "Administrator", user: "admin", pass: "123", role: "admin" },
    { name: "Sir Ali", user: "ali", pass: "123", role: "teacher" },
    { name: "Madam Sara", user: "sara", pass: "123", role: "teacher" },
    ...generatedStudents.map(s => ({ name: s.name, user: s.username, pass: "123", role: "student", class: s.class }))
];

// DATA LOADING & AUTO-REPAIR
let users = JSON.parse(localStorage.getItem('ams_users'));
let students = JSON.parse(localStorage.getItem('ams_students'));

if (!users || users.length === 0) {
    users = defaultUsers;
    localStorage.setItem('ams_users', JSON.stringify(users));
}
if (!students || students.length === 0) {
    students = generatedStudents;
    localStorage.setItem('ams_students', JSON.stringify(students));
}

let currentUser = null;
let quizInterval = null; // Timer variable
document.getElementById('current-date-display').innerText = new Date().toLocaleDateString();

// --- RESET SYSTEM ---
function hardResetSystem() {
    if(confirm("Reset all data to default? This fixes login issues.")) {
        localStorage.clear();
        location.reload();
    }
}

// --- LOGIN LOGIC ---
function handleLogin(e) {
    e.preventDefault();
    let currentUsers = JSON.parse(localStorage.getItem('ams_users')) || defaultUsers;
    
    const userIn = document.getElementById('login-user').value.trim();
    const passIn = document.getElementById('login-pass').value.trim();

    const foundUser = currentUsers.find(u => u.user.toLowerCase() === userIn.toLowerCase() && u.pass === passIn);

    if(foundUser) {
        currentUser = foundUser;
        loadDashboard();
    } else {
        alert("Invalid Login!");
    }
}

function loadDashboard() {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'flex';
    
    document.getElementById('display-user').innerText = currentUser.name;
    document.getElementById('user-avatar').src = `https://ui-avatars.com/api/?name=${currentUser.name}&background=random`;
    document.getElementById('welcome-name').innerText = currentUser.name;
    document.getElementById('display-role').innerText = currentUser.role.toUpperCase();
    
    document.querySelectorAll('.nav-link').forEach(el => el.parentElement.style.display = 'none');
    document.getElementById('btn-home').parentElement.style.display = 'block';

    if(currentUser.role === 'admin') {
        document.getElementById('admin-menu').style.display = 'block';
        loadAdminStudentList(); loadAdminTeacherList();
    } else if(currentUser.role === 'teacher') {
        document.getElementById('teacher-menu').style.display = 'block';
        document.getElementById('admin-widgets').style.display = 'none';
        document.getElementById('attendance-date').valueAsDate = new Date();
        // Trigger count update for default view
        updateQuizCount();
    } else if(currentUser.role === 'student') {
        document.getElementById('student-menu').style.display = 'block';
        document.getElementById('admin-widgets').style.display = 'none';
        showSection('report'); loadStudentReport(); return;
    }
    
    document.getElementById('total-students-count').innerText = students.length;
    document.getElementById('total-teachers-count').innerText = JSON.parse(localStorage.getItem('ams_users')).filter(u => u.role === 'teacher').length;
}

function showSection(id) {
    document.querySelectorAll('.content-section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
    document.getElementById('section-'+id).classList.add('active');
    if(document.getElementById('btn-'+id)) document.getElementById('btn-'+id).classList.add('active');
}

function logout() { 
    if(quizInterval) clearInterval(quizInterval);
    location.reload(); 
}

// --- ADMIN FUNCTIONS ---
function addTeacher(e) {
    e.preventDefault();
    const name = document.getElementById('new-teacher-name').value;
    const user = document.getElementById('new-teacher-user').value.trim().toLowerCase();
    const pass = document.getElementById('new-teacher-pass').value;
    users.push({ name, user, pass, role: 'teacher' });
    localStorage.setItem('ams_users', JSON.stringify(users));
    e.target.reset(); loadAdminTeacherList(); alert("Teacher Added!");
}

function loadAdminTeacherList() {
    const list = document.getElementById('admin-teacher-list');
    const teachers = users.filter(u => u.role === 'teacher');
    list.innerHTML = teachers.map(t => `<tr><td>${t.name}</td><td>${t.user}</td><td><button class="btn btn-sm text-danger" onclick="deleteTeacher('${t.user}')"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function deleteTeacher(u) { if(confirm("Delete?")) { users = users.filter(x => x.user !== u); localStorage.setItem('ams_users', JSON.stringify(users)); loadAdminTeacherList(); } }

function addStudent(e) {
    e.preventDefault();
    const name = document.getElementById('new-name').value;
    const roll = document.getElementById('new-roll').value;
    const cls = document.getElementById('new-class').value;
    const user = document.getElementById('new-student-user').value.trim().toLowerCase();
    const pass = document.getElementById('new-student-pass').value;
    
    students.push({ id: Date.now(), name, roll, class: cls, username: user });
    users.push({ name, user, pass, role: 'student', class: cls });
    
    localStorage.setItem('ams_students', JSON.stringify(students));
    localStorage.setItem('ams_users', JSON.stringify(users));
    e.target.reset(); loadAdminStudentList(); alert("Student Added!");
}

function loadAdminStudentList() {
    const filter = document.getElementById('admin-class-filter').value;
    const list = document.getElementById('admin-student-list');
    let data = students;
    if(filter !== 'All') data = students.filter(s => s.class === filter);
    list.innerHTML = data.map(s => `<tr><td>${s.name}</td><td>${s.username}</td><td>${s.class}</td><td><button class="btn btn-sm text-danger" onclick="deleteStudent(${s.id},'${s.username}')"><i class="fas fa-trash"></i></button></td></tr>`).join('');
}

function deleteStudent(id, user) {
    if(confirm("Delete?")) {
        students = students.filter(s => s.id !== id);
        users = users.filter(u => u.user !== user);
        localStorage.setItem('ams_students', JSON.stringify(students));
        localStorage.setItem('ams_users', JSON.stringify(users));
        loadAdminStudentList();
    }
}

// --- ATTENDANCE (UPDATED TO "Present" / "Absent") ---
function loadTeacherTable() {
    const cls = document.getElementById('teacher-class-select').value;
    const tbody = document.getElementById('student-table-body');
    if(!cls) return;
    const data = students.filter(s => s.class === cls);
    tbody.innerHTML = data.length ? data.map(s => `<tr><td>${s.roll}</td><td>${s.name}</td><td class="text-center"><div class="btn-group btn-group-sm"><input type="radio" class="btn-check" name="s-${s.id}" id="p-${s.id}" value="Present" checked><label class="btn btn-outline-success" for="p-${s.id}">Present</label><input type="radio" class="btn-check" name="s-${s.id}" id="a-${s.id}" value="Absent"><label class="btn btn-outline-danger" for="a-${s.id}">Absent</label></div></td></tr>`).join('') : `<tr><td colspan="3" class="text-center text-danger">No Students</td></tr>`;
}

function saveAttendance() {
    const date = document.getElementById('attendance-date').value;
    const cls = document.getElementById('teacher-class-select').value;
    const sub = document.getElementById('attendance-subject').value;
    if(!date || !cls || !sub) { alert("Missing Details"); return; }
    
    let records = JSON.parse(localStorage.getItem('attendance_records')) || [];
    const classStudents = students.filter(s => s.class === cls);
    
    classStudents.forEach(s => {
        const status = document.querySelector(`input[name="s-${s.id}"]:checked`);
        if(status) records.push({ studentId: s.id, name: s.name, roll: s.roll, class: s.class, subject: sub, date: date, status: status.value });
    });
    
    localStorage.setItem('attendance_records', JSON.stringify(records));
    document.getElementById('save-success-msg').classList.remove('d-none');
    setTimeout(() => document.getElementById('save-success-msg').classList.add('d-none'), 3000);
}

// --- REPORTS ---
function checkHistory() {
    const date = document.getElementById('history-date').value;
    const cls = document.getElementById('history-class').value;
    const records = JSON.parse(localStorage.getItem('attendance_records')) || [];
    const filtered = records.filter(r => r.date === date && r.class === cls);
    document.getElementById('history-table-body').innerHTML = filtered.length ? filtered.map(r => `<tr><td>${r.name}</td><td>${r.class}</td><td>${r.subject}</td><td><span class="badge ${r.status==='Present'?'bg-success':'bg-danger'}">${r.status}</span></td></tr>`).join('') : "<tr><td colspan='4' class='text-center'>No Data</td></tr>";
}

function loadStudentReport() {
    const records = JSON.parse(localStorage.getItem('attendance_records')) || [];
    const myRecs = records.filter(r => r.name === currentUser.name);
    const p = myRecs.filter(r => r.status === 'Present').length;
    const a = myRecs.length - p;
    
    document.getElementById('std-present').innerText = p;
    document.getElementById('std-absent').innerText = a;
    document.getElementById('std-percentage').innerText = myRecs.length ? Math.round((p/myRecs.length)*100)+"%" : "0%";
    document.getElementById('std-history-list').innerHTML = myRecs.map(r => `<li class="list-group-item d-flex justify-content-between"><div><span class="fw-bold">${r.subject}</span> <small>${r.date}</small></div><span class="badge ${r.status==='Present'?'bg-success':'bg-danger'}">${r.status}</span></li>`).join('');
}

// --- QUIZ LOGIC (UPDATED WITH ON-SCREEN SUCCESS MSG) ---
function addQuizQuestion(e) {
    e.preventDefault();
    
    const selectedClass = document.getElementById('quiz-class').value;
    const selectedSubject = document.getElementById('quiz-subject').value;

    const qData = {
        id: Date.now(),
        class: selectedClass,
        subject: selectedSubject,
        question: document.getElementById('quiz-question').value,
        options: { A: document.getElementById('opt-a').value, B: document.getElementById('opt-b').value, C: document.getElementById('opt-c').value, D: document.getElementById('opt-d').value },
        correct: document.getElementById('correct-opt').value,
        published: false 
    };
    
    let quizzes = JSON.parse(localStorage.getItem('ams_quizzes')) || [];
    quizzes.push(qData);
    localStorage.setItem('ams_quizzes', JSON.stringify(quizzes));
    
    e.target.reset(); 
    document.getElementById('quiz-class').value = selectedClass;
    document.getElementById('quiz-subject').value = selectedSubject;
    
    updateQuizCount();
    alert("Next Question Added!");
}

function updateQuizCount() {
    const cls = document.getElementById('quiz-class').value;
    const sub = document.getElementById('quiz-subject').value;
    const quizzes = JSON.parse(localStorage.getItem('ams_quizzes')) || [];
    
    const total = quizzes.filter(q => q.class === cls && q.subject === sub);
    const uploaded = total.filter(q => q.published === true || q.published === undefined).length; 
    const pending = total.length - uploaded;

    document.getElementById('uploaded-count').innerText = uploaded;
    document.getElementById('pending-count').innerText = pending;
}

function uploadQuiz() {
    const cls = document.getElementById('quiz-class').value;
    const sub = document.getElementById('quiz-subject').value;
    const duration = document.getElementById('quiz-duration').value; 
    let quizzes = JSON.parse(localStorage.getItem('ams_quizzes')) || [];
    
    const pendingCount = quizzes.filter(q => q.class === cls && q.subject === sub && q.published === false).length;

    if(pendingCount === 0) {
        alert("No new questions to upload for this Class/Subject.");
        return;
    }

    if(confirm(`Publish ${pendingCount} questions to ${cls} students with a ${duration} minute timer?`)) {
        // Save settings
        let config = JSON.parse(localStorage.getItem('ams_quiz_config')) || {};
        config[`${cls}_${sub}`] = { duration: parseInt(duration) };
        localStorage.setItem('ams_quiz_config', JSON.stringify(config));

        // Publish questions
        quizzes.forEach(q => {
            if(q.class === cls && q.subject === sub) {
                q.published = true;
            }
        });
        localStorage.setItem('ams_quizzes', JSON.stringify(quizzes));
        updateQuizCount();
        
        // --- ON SCREEN SUCCESS MESSAGE ---
        const msgDiv = document.getElementById('quiz-upload-msg');
        const now = new Date();
        const end = new Date(now.getTime() + parseInt(duration) * 60000);
        const formatTime = (date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        msgDiv.innerHTML = `
            <h5 class="alert-heading"><i class="fas fa-check-circle"></i> Quiz Published!</h5>
            <hr>
            <p class="mb-0">
                <strong>Start Time:</strong> ${formatTime(now)}<br>
                <strong>End Time:</strong> ${formatTime(end)}
            </p>
        `;
        msgDiv.classList.remove('d-none');
        
        // Hide after 10 seconds
        setTimeout(() => msgDiv.classList.add('d-none'), 10000);
    }
}

function loadStudentQuiz() {
    if(quizInterval) clearInterval(quizInterval); // Clear old timer if any
    const sub = document.getElementById('student-quiz-subject').value;
    const container = document.getElementById('quiz-container');
    const timerDisplay = document.getElementById('timer-display');
    document.getElementById('quiz-score-display').innerText = "";
    timerDisplay.classList.add('d-none');
    
    const quizzes = JSON.parse(localStorage.getItem('ams_quizzes')) || [];
    
    const myQuiz = quizzes.filter(q => 
        q.subject === sub && 
        q.class === currentUser.class && 
        (q.published === true || q.published === undefined)
    );
    
    if(!myQuiz.length) { 
        container.innerHTML = `<div class="alert alert-info">No active quiz found for ${sub}.</div>`; 
        document.getElementById('submit-quiz-btn').classList.add('d-none'); 
        return; 
    }
    
    // Render Quiz
    container.innerHTML = myQuiz.map((q, i) => `
        <div class="mb-4 border-bottom pb-3"><p class="fw-bold">${i+1}. ${q.question}</p>
        <div class="ms-2">
            ${['A','B','C','D'].map(opt => `<div class="form-check"><input class="form-check-input" type="radio" name="q-${q.id}" value="${opt}" id="q-${q.id}-${opt}"><label class="form-check-label" for="q-${q.id}-${opt}">${q.options[opt]}</label></div>`).join('')}
        </div></div>`).join('');
    document.getElementById('submit-quiz-btn').classList.remove('d-none');

    // START TIMER
    const config = JSON.parse(localStorage.getItem('ams_quiz_config')) || {};
    const setting = config[`${currentUser.class}_${sub}`];
    const duration = setting ? setting.duration : 10; // Default 10 mins if not set
    startTimer(duration);
}

function startTimer(minutes) {
    let time = minutes * 60;
    const display = document.getElementById('timer-display');
    display.classList.remove('d-none');
    
    quizInterval = setInterval(() => {
        const m = Math.floor(time / 60);
        const s = time % 60;
        display.innerText = `Time: ${m}:${s < 10 ? '0' : ''}${s}`;
        time--;

        if (time < 0) {
            clearInterval(quizInterval);
            alert("Time's Up! Submitting Quiz...");
            submitQuiz();
        }
    }, 1000);
}

function submitQuiz() {
    if(quizInterval) clearInterval(quizInterval); // Stop Timer
    document.getElementById('timer-display').classList.add('d-none');

    const sub = document.getElementById('student-quiz-subject').value;
    const quizzes = JSON.parse(localStorage.getItem('ams_quizzes')) || [];
    
    const myQuiz = quizzes.filter(q => 
        q.subject === sub && 
        q.class === currentUser.class && 
        (q.published === true || q.published === undefined)
    );
    let score = 0;
    
    myQuiz.forEach(q => {
        const ans = document.querySelector(`input[name="q-${q.id}"]:checked`);
        if(ans) {
            if(ans.value === q.correct) {
                score++;
                ans.parentElement.classList.add('text-success', 'fw-bold');
            } else {
                ans.parentElement.classList.add('text-danger', 'fw-bold', 'text-decoration-line-through');
            }
        }
    });
    
    document.getElementById('quiz-score-display').innerText = `Score: ${score} / ${myQuiz.length}`;
    document.getElementById('submit-quiz-btn').classList.add('d-none');
    document.querySelector('.dashboard-card').scrollIntoView({behavior:'smooth'});
    alert(`You scored ${score} out of ${myQuiz.length}!`);
}
// let city = "Haripur";
// console.log(city)
// city = "Saudia Arabia";
// console.log(city)

// let round = 3;

// if(round ===1){
//     console.log("check your opponent")

// }else if(round ===2){
//     console.log("i will hit him");
    
// }else if ( round ===3){
//     console.log("i will knockout")
// };

// let myWeight = 64;

// let opponentWeight = 75;

// console.log(myWeight * 2);
// console.log(opponentWeight / 5);
// console.log(10 % 3);

// let a = 65;
// let b = 3;


// console.log(a + b) 

// console.log(a - b)

// console.log(a * b)

// console.log(a / b) 

// console.log(a % b); 
    

// for (let i=1;i<=7; i++){
//     if(i === 1){
//         console.log("monday");
//     }else if(i===2){
//         console.log("tuesday");
//     }else if(i ===3){
//         console.log("Wednesday");
//     }else if(i===4){
//         console.log("Thursday");
//     }else if(i===5){
//         console.log("Friday");
//     }else if(i===6){
//         console.log("Saturday");
//     }else if(i===7){
//         console.log("Sunday");
//     }
// }


// for (let i = 1; i <= 3; i++) {
// if (i === 1) {

// console.log("Round 1 - check opponent");

// } else if (i === 2) {

// console.log("Round 2 - rain of punches");

// } else if (i === 3) {

// console.log("Round 3 - knockout");

// }
// }