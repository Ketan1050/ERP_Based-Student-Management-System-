// --- SIMULATED STUDENT EXAM DATABASE ---
let studentExamDatabase = { "ADT23SOCB0514": { name: "KETAN", course: "B.Tech in Computer Science", photoUrl: "https://placehold.co/150x150/e2e8f0/334155?text=Ketan", cgpa: "8.75", registeredSubjects: [{ subject: "Compiler Design", code: "CS301", credits: 4 }, { subject: "Database Management Systems", code: "CS304", credits: 3 }], results: { "Semester 2": { sgpa: "8.50", marks: [ { subject: "Data Structures & Algorithms", code: "CS202", marks: 82, grade: "A", credits: 4 }, { subject: "Digital Logic Design", code: "EC203", marks: 88, grade: "A", credits: 3 }, { subject: "Object Oriented Programming", code: "CS204", marks: 79, grade: "B+", credits: 3 } ] }, "Semester 1": { sgpa: "9.00", marks: [ { subject: "Engineering Physics", code: "PH102", marks: 88, grade: "A", credits: 3 }, { subject: "Programming for Problem Solving", code: "CS104", marks: 45, grade: "F", credits: 0 } ] } }, examSchedule: [ { subject: "Compiler Design", code: "CS301", date: "2025-11-10", time: "10:00 AM - 01:00 PM", room: "A-201" }, { subject: "Database Management Systems", code: "CS304", date: "2025-11-19", time: "10:00 AM - 01:00 PM", room: "A-203" } ] }, "2024ME205": { name: "Jane Smith", course: "B.Tech in Mechanical Eng.", photoUrl: "https://placehold.co/150x150/e2e8f0/334155?text=Jane+S", cgpa: "8.10", registeredSubjects: [{ subject: "Fluid Mechanics", code: "ME201", credits: 4 }], results: { "Semester 1": { sgpa: "8.20", marks: [ { subject: "Engineering Mechanics", code: "ME101", marks: 85, grade: "A", credits: 4 }, { subject: "Thermodynamics", code: "ME102", marks: 75, grade: "B+", credits: 4 } ] } }, examSchedule: [ { subject: "Fluid Mechanics", code: "ME201", date: "2025-11-11", time: "10:00 AM - 01:00 PM", room: "B-105" } ] } };
let availableSubjects = [{ subject: "Advanced Algorithms", code: "CS401", credits: 4, semester: 3 }, { subject: "Machine Learning", code: "CS402", credits: 3, semester: 3 }, { subject: "Cloud Computing", code: "CS403", credits: 3, semester: 3 }, { subject: "Cyber Security", code: "CS404", credits: 3, semester: 3 }];
const adminCredentials = { password: "password123" };

let currentStudentId = null;

document.addEventListener('DOMContentLoaded', () => {
    feather.replace();
    setupInitialListeners();
});

// --- CORE APP NAVIGATION ---
function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    feather.replace();
}

function setupInitialListeners() {
    document.getElementById('show-student-login-btn').addEventListener('click', () => showView('student-login-page'));
    document.getElementById('show-admin-login-btn').addEventListener('click', () => showView('admin-login-page'));
    
    document.querySelectorAll('.back-to-choice').forEach(btn => {
        btn.addEventListener('click', () => showView('login-choice-page'));
    });

    document.getElementById('proceedBtn').addEventListener('click', handleStudentLogin);
    document.getElementById('gateStudentIdInput').addEventListener('keypress', e => { if (e.key === 'Enter') handleStudentLogin(); });
    
    document.getElementById('adminLoginBtn').addEventListener('click', handleAdminLogin);
    document.getElementById('adminPassword').addEventListener('keypress', e => { if (e.key === 'Enter') handleAdminLogin(); });

    document.getElementById('student-logout-btn').addEventListener('click', () => {
        currentStudentId = null;
        showView('student-login-page');
    });
    
    document.getElementById('admin-logout-btn').addEventListener('click', () => {
        document.getElementById('adminPassword').value = '';
        document.getElementById('admin-student-details').classList.add('hidden');
        document.getElementById('adminStudentSearch').value = '';
        showView('login-choice-page');
    });
}

function handleStudentLogin() {
    const studentId = document.getElementById('gateStudentIdInput').value.trim().toUpperCase();
    if (studentExamDatabase[studentId]) {
        currentStudentId = studentId;
        showView('main-portal');
        initializeAppForStudent();
    } else {
        document.getElementById('gate-error-message').textContent = 'Invalid Student ID.';
    }
}

function handleAdminLogin() {
    const password = document.getElementById('adminPassword').value;
    if (password === adminCredentials.password) {
        showView('admin-portal');
        initializeAppForAdmin();
        document.getElementById('admin-error-message').textContent = '';
    } else {
        document.getElementById('admin-error-message').textContent = 'Invalid password.';
    }
}

// --- STUDENT PORTAL ---
function initializeAppForStudent() {
    renderAllStudentTabs();
    document.getElementById('tab-buttons').addEventListener('click', (e) => handleTabSwitch(e, '#main-portal'));
}

function renderAllStudentTabs() {
    renderResultsTab();
    renderScheduleTab();
    renderAdmitCardTab();
    renderSubjectRegistrationTab();
    renderStudyPlannerTab();
    
    // Set first tab as active
    document.querySelector('#main-portal .tab-button[data-tab="results"]').click();
    feather.replace();
}

function handleTabSwitch(e, portalSelector) {
    const clickedButton = e.target.closest('.tab-button, .admin-tab-button');
    if (!clickedButton) return;
    const portal = document.querySelector(portalSelector);
    portal.querySelectorAll('.tab-button, .admin-tab-button').forEach(btn => btn.classList.remove('active'));
    clickedButton.classList.add('active');
    portal.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    portal.querySelector(`#${clickedButton.dataset.tab}`).classList.add('active');
}

function getGradeTagColor(grade) {
    if (['O', 'A+'].includes(grade)) return 'bg-green-100 text-green-800';
    if (['A', 'B+'].includes(grade)) return 'bg-blue-100 text-blue-800';
    if (['B', 'C'].includes(grade)) return 'bg-yellow-100 text-yellow-800';
    if (grade === 'F') return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
}

function renderResultsTab() {
    const container = document.getElementById('results');
    const studentData = studentExamDatabase[currentStudentId];
    const semesters = Object.keys(studentData.results);
    container.innerHTML = `
        <div class="sm:flex sm:justify-between sm:items-center">
            <div>
                <h2 class="text-2xl font-semibold text-gray-800">Academic Results</h2>
                <p class="text-sm text-gray-500 mt-1">Your official marks and grade reports.</p>
            </div>
            <div class="mt-4 sm:mt-0">
                <label for="semester-select" class="sr-only">Select Semester</label>
                <select id="semester-select" class="rounded-lg border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500">
                    ${semesters.map(sem => `<option value="${sem}">${sem}</option>`).join('')}
                </select>
            </div>
        </div>
        <div id="marksheet" class="mt-8"></div>`;
    const semesterSelect = document.getElementById('semester-select');
    semesterSelect.addEventListener('change', e => renderMarksheet(e.target.value));
    renderMarksheet(semesterSelect.value);
}

function renderMarksheet(semester) {
    const marksheetDiv = document.getElementById('marksheet');
    const studentData = studentExamDatabase[currentStudentId];
    const data = studentData.results[semester];
    if (!data) return;
    const tableRows = data.marks.map(item => `<tr class="${item.grade === 'F' ? 'bg-red-50' : ''}"><td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">${item.code}</td><td class="whitespace-nowrap px-3 py-4 text-sm text-gray-600">${item.subject}</td><td class="whitespace-nowrap px-3 py-4 text-sm text-center text-gray-600">${item.credits}</td><td class="whitespace-nowrap px-3 py-4 text-sm text-center text-gray-600">${item.marks}</td><td class="whitespace-nowrap px-3 py-4 text-sm text-center"><span class="grade-tag ${getGradeTagColor(item.grade)}">${item.grade}</span></td></tr>`).join('');
    const analyzeBtnHtml = `<div class="mt-6 text-center"><button id="analyze-results-btn" class="inline-flex items-center gap-2 py-2 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700"><i data-feather="bar-chart-2" class="h-4 w-4"></i> Analyze Performance with AI ✨</button></div>`;
    marksheetDiv.innerHTML = `<div class="border rounded-lg overflow-hidden"><div class="p-4 bg-gray-50 border-b grid grid-cols-2 md:grid-cols-4 gap-4 text-sm"><div><p class="font-medium text-gray-500">Student Name</p><p class="font-semibold text-gray-800">${studentData.name}</p></div><div><p class="font-medium text-gray-500">Student ID</p><p class="font-semibold text-gray-800">${currentStudentId}</p></div><div><p class="font-medium text-gray-500">SGPA</p><p class="font-bold text-xl text-pink-600">${data.sgpa}</p></div><div><p class="font-medium text-gray-500">Overall CGPA</p><p class="font-bold text-xl text-pink-600">${studentData.cgpa}</p></div></div><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Code</th><th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Subject</th><th scope="col" class="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">Credits</th><th scope="col" class="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">Marks</th><th scope="col" class="px-3 py-3.5 text-center text-sm font-semibold text-gray-900">Grade</th></tr></thead><tbody class="divide-y divide-gray-200 bg-white">${tableRows}</tbody></table></div>${analyzeBtnHtml}`;
    feather.replace();
    document.getElementById('analyze-results-btn').addEventListener('click', handleAnalyzeResults);
}

function renderScheduleTab() {
    const container = document.getElementById('schedule');
    const scheduleBody = studentExamDatabase[currentStudentId].examSchedule.map(exam => `<tr><td class="py-4 pl-4 pr-3 text-sm sm:pl-6"><div class="font-medium text-gray-900">${exam.subject}</div><div class="text-gray-500">${exam.code}</div></td><td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">${exam.date}</td><td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">${exam.time}</td><td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500 font-medium">${exam.room}</td></tr>`).join('');
    container.innerHTML = `<h2 class="text-2xl font-semibold text-gray-800 mb-4">Upcoming Exam Schedule</h2><div class="border rounded-lg overflow-hidden"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th scope="col" class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Subject</th><th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Date</th><th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Time</th><th scope="col" class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Room No.</th></tr></thead><tbody class="divide-y divide-gray-200 bg-white">${scheduleBody}</tbody></table></div>`;
}

function renderAdmitCardTab() {
    const container = document.getElementById('admit-card');
    const data = studentExamDatabase[currentStudentId];
    const admitCardContent = `<div class="text-center border-b pb-4 mb-4"><h3 class="text-xl font-bold text-gray-800">College of Engineering</h3><p class="text-md font-semibold text-pink-700">Admit Card - End Semester Examination</p></div><div class="flex flex-col sm:flex-row gap-6 items-start"><div class="flex-shrink-0"><img class="h-32 w-32 rounded-lg object-cover border-4 border-white shadow-md" src="${data.photoUrl}" alt="Student Photo"></div><div class="text-sm grid grid-cols-2 gap-x-6 gap-y-3 flex-grow"><div><strong class="font-medium text-gray-500 block">Name:</strong><span class="text-gray-900">${data.name}</span></div><div><strong class="font-medium text-gray-500 block">Student ID:</strong><span class="text-gray-900">${currentStudentId}</span></div><div><strong class="font-medium text-gray-500 block">Course:</strong><span class="text-gray-900">${data.course}</span></div><div><strong class="font-medium text-gray-500 block">Exam Session:</strong><span class="text-gray-900">Fall 2025</span></div></div></div><div class="mt-6 border-t pt-4"><h4 class="font-semibold text-gray-700 mb-2">Instructions:</h4><ul class="list-disc list-inside text-xs text-gray-600 space-y-1"><li>Report to the examination hall 30 minutes before the scheduled time.</li><li>This admit card and a valid College ID are mandatory for entry.</li><li>Electronic devices (mobiles, smartwatches, etc.) are strictly prohibited.</li></ul></div>`;
    container.innerHTML = `<h2 class="text-2xl font-semibold text-gray-800 mb-4">Examination Admit Card</h2><div class="border-2 border-dashed rounded-lg p-6 max-w-3xl mx-auto">${admitCardContent}</div><div class="text-center mt-6"><button id="downloadAdmitCardBtn" class="inline-flex items-center py-2 px-4 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700"><i data-feather="download" class="mr-2 h-4 w-4"></i>Download Admit Card</button></div>`;
    document.getElementById('downloadAdmitCardBtn').addEventListener('click', handleDownloadAdmitCard);
}

function renderSubjectRegistrationTab() {
    const container = document.getElementById('subject-registration');
    const studentData = studentExamDatabase[currentStudentId];
    const registeredCodes = studentData.registeredSubjects.map(s => s.code);
    const subjectsHtml = availableSubjects.map(subject => {
        const isRegistered = registeredCodes.includes(subject.code);
        return `
            <div class="flex items-center justify-between p-3 rounded-md ${isRegistered ? 'bg-green-50' : 'bg-gray-50'}">
                <div>
                    <p class="font-medium text-gray-800">${subject.subject} (${subject.code})</p>
                    <p class="text-sm text-gray-500">Credits: ${subject.credits}</p>
                </div>
                <input type="checkbox" data-code="${subject.code}" class="h-5 w-5 rounded border-gray-300 text-pink-600 focus:ring-pink-500" ${isRegistered ? 'checked' : ''}>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <h2 class="text-2xl font-semibold text-gray-800 mb-2">Subject Registration</h2>
        <p class="text-gray-500 mb-6">Select the subjects you want to register for this semester.</p>
        <div class="space-y-4 max-w-2xl">${subjectsHtml}</div>
        <div class="mt-6">
            <button id="save-registration-btn" class="inline-flex items-center py-2 px-4 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700">Save Registration</button>
            <p id="registration-success-msg" class="text-green-600 font-medium h-5 mt-2"></p>
        </div>
    `;
    document.getElementById('save-registration-btn').addEventListener('click', handleSaveRegistration);
}

function handleSaveRegistration() {
    const checkboxes = document.querySelectorAll('#subject-registration input[type="checkbox"]');
    const newRegisteredSubjects = [];
    checkboxes.forEach(cb => {
        if (cb.checked) {
            const subject = availableSubjects.find(s => s.code === cb.dataset.code);
            if (subject) {
                newRegisteredSubjects.push({ subject: subject.subject, code: subject.code, credits: subject.credits });
            }
        }
    });
    studentExamDatabase[currentStudentId].registeredSubjects = newRegisteredSubjects;
    
    const successMsg = document.getElementById('registration-success-msg');
    successMsg.textContent = "Registration saved successfully!";
    setTimeout(() => successMsg.textContent = "", 3000);
}

function renderStudyPlannerTab() {
     const container = document.getElementById('study-planner');
     container.innerHTML = `
        <h2 class="text-2xl font-semibold text-gray-700 mb-2">AI Exam Study Planner ✨</h2>
        <p class="text-gray-500 mb-6">Get a personalized study plan for your upcoming exams.</p>
        <div class="max-w-md space-y-4">
            <div>
                <label for="study-hours" class="block text-sm font-medium text-gray-700">How many hours can you study per day?</label>
                <input type="number" id="study-hours" value="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
            </div>
            <div>
                <label for="study-style" class="block text-sm font-medium text-gray-700">What's your preferred study style?</label>
                <select id="study-style" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                    <option>Balanced (mix of theory and practice)</option>
                    <option>Theory-focused first</option>
                    <option>Practice-heavy first</option>
                </select>
            </div>
            <button id="generate-plan-btn" class="inline-flex items-center py-2 px-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700">Generate My Study Plan ✨</button>
        </div>`;
    document.getElementById('generate-plan-btn').addEventListener('click', handleGenerateStudyPlan);
}

function handleDownloadAdmitCard() {
    const data = studentExamDatabase[currentStudentId];
    const receiptWindow = window.open('', '_blank');
    const receiptHtml = `<html><head><title>Admit Card ${currentStudentId}</title><style>body{font-family: sans-serif; margin: 1rem;} .card{max-width: 800px; margin: auto; border: 2px solid #333; padding: 2rem; border-style: dashed;} h1, h2, p {margin: 0 0 0.5rem 0;} table{width: 100%; border-collapse: collapse; margin-top: 1rem;} th, td { padding: 8px; border: 1px solid #ddd; text-align: left;}</style></head><body><div class="card"><div style="text-align: center; border-bottom: 1px solid #ccc; padding-bottom: 1rem; margin-bottom: 1rem;"><h1>College of Engineering</h1><h2>Admit Card - Fall 2025</h2></div><div style="display: flex; gap: 2rem; align-items: flex-start;"><img src="${data.photoUrl}" alt="Photo" style="width: 120px; height: 120px; border: 1px solid #ccc;"><div style="flex-grow: 1;"><p><strong>Name:</strong> ${data.name}</p><p><strong>Student ID:</strong> ${currentStudentId}</p><p><strong>Course:</strong> ${data.course}</p></div></div><h2 style="margin-top: 2rem;">Exam Schedule</h2><table><thead><tr><th>Subject</th><th>Date</th><th>Time</th><th>Room</th></tr></thead><tbody>${data.examSchedule.map(exam => `<tr><td>${exam.subject} (${exam.code})</td><td>${exam.date}</td><td>${exam.time}</td><td>${exam.room}</td></tr>`).join('')}</tbody></table><div style="margin-top: 2rem; border-top: 1px solid #ccc; padding-top: 1rem;"><h3>Instructions</h3><ul style="font-size: 0.9rem; padding-left: 1.5rem;"><li>Report to the examination hall 30 minutes before the scheduled time.</li><li>This admit card and a valid College ID are mandatory for entry.</li><li>Electronic devices are strictly prohibited.</li></ul></div></div></body></html>`;
    receiptWindow.document.write(receiptHtml);
    receiptWindow.document.close();
    receiptWindow.print();
}


// --- ADMIN PORTAL ---
function initializeAppForAdmin() {
    document.getElementById('admin-tab-buttons').addEventListener('click', (e) => handleTabSwitch(e, '#admin-portal'));
    document.getElementById('adminSearchBtn').addEventListener('click', handleAdminSearch);
    document.getElementById('adminStudentSearch').addEventListener('keypress', e => { if (e.key === 'Enter') handleAdminSearch(); });
    renderSubjectManagementTab(); // Initial render
}

function handleAdminSearch() {
    const studentId = document.getElementById('adminStudentSearch').value.trim().toUpperCase();
    const errorEl = document.getElementById('admin-search-error');
    const detailsContainer = document.getElementById('admin-student-details');

    if (studentExamDatabase[studentId]) {
        errorEl.textContent = '';
        renderAdminEditForm(studentId);
        detailsContainer.classList.remove('hidden');
    } else {
        errorEl.textContent = 'Student ID not found.';
        detailsContainer.classList.add('hidden');
    }
}

function renderAdminEditForm(studentId) {
    const container = document.getElementById('admin-edit-form-container');
    const studentData = studentExamDatabase[studentId];
    const registeredCodes = studentData.registeredSubjects.map(s => s.code);
    
    const subjectsHtml = availableSubjects.map(subject => {
        const isRegistered = registeredCodes.includes(subject.code);
        return `
            <div class="flex items-center justify-between p-3 rounded-md ${isRegistered ? 'bg-indigo-50' : 'bg-gray-50'}">
                <div>
                    <p class="font-medium text-gray-800">${subject.subject} (${subject.code})</p>
                    <p class="text-sm text-gray-500">Credits: ${subject.credits}</p>
                </div>
                <input type="checkbox" data-code="${subject.code}" class="admin-subject-cb h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" ${isRegistered ? 'checked' : ''}>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700">Student ID</label>
                <input type="text" value="${studentId}" class="mt-1 block w-full bg-gray-100 rounded-md border-gray-300" readonly>
            </div>
            <div>
                <label for="edit-student-name" class="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" id="edit-student-name" value="${studentData.name}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
            </div>
             <div>
                <label for="edit-student-course" class="block text-sm font-medium text-gray-700">Course</label>
                <input type="text" id="edit-student-course" value="${studentData.course}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
            </div>
             <div>
                <label for="edit-student-cgpa" class="block text-sm font-medium text-gray-700">Overall CGPA</label>
                <input type="text" id="edit-student-cgpa" value="${studentData.cgpa}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
            </div>
        </div>
        
        <div class="mt-6 border-t pt-4">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Update Subject Registration</h3>
            <div class="space-y-3">${subjectsHtml}</div>
        </div>

        <div class="mt-6 flex justify-end">
             <button id="save-student-changes-btn" data-id="${studentId}" class="inline-flex items-center py-2 px-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700">
                <i data-feather="check-circle" class="mr-2 h-4 w-4"></i> Save Changes
             </button>
        </div>
        <p id="admin-save-success" class="text-green-600 font-medium h-5 mt-2 text-right"></p>
    `;
    feather.replace();
    document.getElementById('save-student-changes-btn').addEventListener('click', handleSaveChanges);
}

function handleSaveChanges(e) {
    const studentId = e.target.closest('button').dataset.id;
    const studentData = studentExamDatabase[studentId];

    // Update basic details
    studentData.name = document.getElementById('edit-student-name').value;
    studentData.course = document.getElementById('edit-student-course').value;
    studentData.cgpa = document.getElementById('edit-student-cgpa').value;
    
    // Update subject registration
    const checkboxes = document.querySelectorAll('#admin-edit-form-container .admin-subject-cb');
    const newRegisteredSubjects = [];
    checkboxes.forEach(cb => {
        if (cb.checked) {
            const subject = availableSubjects.find(s => s.code === cb.dataset.code);
            if (subject) {
                newRegisteredSubjects.push({ subject: subject.subject, code: subject.code, credits: subject.credits });
            }
        }
    });
    studentData.registeredSubjects = newRegisteredSubjects;

    const successMsg = document.getElementById('admin-save-success');
    successMsg.textContent = "Student details updated successfully!";
    setTimeout(() => successMsg.textContent = "", 3000);
}

function renderSubjectManagementTab() {
    const container = document.getElementById('subject-list-container');
    container.innerHTML = availableSubjects.map(sub => `
        <div class="flex items-center justify-between p-2 border rounded-md">
            <div>
                <p class="font-semibold">${sub.subject} (${sub.code})</p>
                <p class="text-sm text-gray-500">Credits: ${sub.credits}, Semester: ${sub.semester}</p>
            </div>
            <button class="delete-subject-btn text-red-500 hover:text-red-700" data-code="${sub.code}"><i data-feather="trash-2" class="h-4 w-4"></i></button>
        </div>
    `).join('');
    
    document.querySelectorAll('.delete-subject-btn').forEach(btn => {
        btn.addEventListener('click', handleDeleteSubject);
    });
    document.getElementById('add-subject-form').addEventListener('submit', handleAddSubject);
    feather.replace();
}

function handleDeleteSubject(e) {
    const code = e.currentTarget.dataset.code;
    availableSubjects = availableSubjects.filter(sub => sub.code !== code);
    renderSubjectManagementTab();
}

function handleAddSubject(e) {
    e.preventDefault();
    const name = document.getElementById('new-subject-name').value;
    const code = document.getElementById('new-subject-code').value.toUpperCase();
    const credits = parseInt(document.getElementById('new-subject-credits').value);
    const semester = parseInt(document.getElementById('new-subject-semester').value);

    if (name && code && credits && semester && !availableSubjects.find(s => s.code === code)) {
        availableSubjects.push({ subject: name, code: code, credits: credits, semester: semester });
        renderSubjectManagementTab();
        e.target.reset();
    } else {
        alert("Please fill all fields correctly. Subject code must be unique.");
    }
}


// --- Gemini API Call & AI MODAL FUNCTIONS ---
async function callGemini(prompt, retries = 3, delay = 1000) {
    const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
    const payload = { contents: [{ parts: [{ text: prompt }] }] };
    try {
        const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) {
            if (response.status === 429 && retries > 0) {
                await new Promise(resolve => setTimeout(resolve, delay));
                return callGemini(prompt, retries - 1, delay * 2);
            }
            throw new Error(`API Error: ${response.statusText}`);
        }
        const result = await response.json();
        return result.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response.";
    } catch (error) {
        console.error("Gemini API call failed:", error);
        if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, delay));
            return callGemini(prompt, retries - 1, delay * 2);
        }
        return "An error occurred while contacting the AI helper.";
    }
}

const loadingSpinner = `<div class="flex justify-center items-center p-8"><div class="loading-spinner w-8 h-8 border-4 rounded-full"></div></div>`;

function showAiModal(title, content) {
    const container = document.getElementById('modal-container');
    container.innerHTML = `<div id="ai-modal" class="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4"><div class="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl animate-fadeIn relative"><button id="close-ai-modal" class="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600"><i data-feather="x" class="h-5 w-5"></i></button><h3 class="text-xl font-semibold text-gray-900 flex items-center gap-2"><span class="sparkle">✨</span> ${title}</h3><div id="ai-modal-content" class="mt-4 text-gray-600 prose prose-sm max-w-none">${content}</div></div></div>`;
    feather.replace();
    document.getElementById('close-ai-modal').addEventListener('click', () => container.innerHTML = '');
}

async function handleAnalyzeResults() {
    const semester = document.getElementById('semester-select').value;
    const studentData = studentExamDatabase[currentStudentId];
    const results = studentData.results[semester];
    const failedSubject = results.marks.find(m => m.grade === 'F');
    let prompt = "";
    let title = `AI Analysis for ${semester}`;
    if (failedSubject) {
        prompt = `Act as a supportive academic advisor. A student, ${studentData.name}, has failed the subject "${failedSubject.subject}" in ${semester}. Their SGPA was ${results.sgpa}. Please provide a concise, encouraging, and actionable recovery plan using markdown. Include: 1. A heading "Don't Worry, Let's Make a Plan". 2. A brief, positive opening acknowledging their effort. 3. Two bullet points on immediate next steps (e.g., talk to the professor, understand the re-examination process). 4. Two bullet points with study strategies to focus on for this specific subject. 5. A concluding sentence to boost their confidence.`;
    } else {
        prompt = `Act as an encouraging academic advisor. A student, ${studentData.name}, has passed ${semester} with an SGPA of ${results.sgpa}. Their overall CGPA is ${studentData.cgpa}. Please provide a concise performance analysis using markdown. Include: 1. A heading "Great Work this Semester!". 2. A sentence congratulating them on their success. 3. Two bullet points highlighting their strengths based on their good grades. 4. Two bullet points with suggestions on how they can build on this success for the next semester (e.g., exploring advanced topics, mentoring juniors).`;
    }
    showAiModal(title, loadingSpinner);
    const response = await callGemini(prompt);
    document.getElementById('ai-modal-content').innerHTML = response.replace(/\n/g, '<br>');
}

async function handleGenerateStudyPlan() {
    const studentData = studentExamDatabase[currentStudentId];
    const schedule = studentData.examSchedule;
    if(schedule.length === 0) {
        showAiModal("AI Study Planner", "<p>No upcoming exams on your schedule. Cannot generate a plan.</p>");
        return;
    }
    const studyHours = document.getElementById('study-hours').value;
    const studyStyle = document.getElementById('study-style').value;
    const today = new Date();
    const firstExamDate = new Date(schedule[0].date);
    const daysUntilExam = Math.ceil((firstExamDate - today) / (1000 * 60 * 60 * 24));
    const title = "Your Personalized AI Study Plan";
    showAiModal(title, loadingSpinner);
    const prompt = `Act as an expert academic coach. Create a personalized study plan for a student with the following details:\n- Upcoming Exams: ${schedule.map(s => s.subject).join(', ')}.\n- Days until the first exam: ${daysUntilExam} days.\n- Available study time: ${studyHours} hours per day.\n- Preferred study style: ${studyStyle}.\n\nGenerate a concise, day-by-day study schedule in markdown format for the next 7 days. Make it realistic and include breaks. For each day, list the subjects to cover and suggest a brief activity (e.g., "Review key concepts," "Solve 10 practice problems"). Start with "Here is a sample 7-day plan to get you started:".`;
    const response = await callGemini(prompt);
    document.getElementById('ai-modal-content').innerHTML = response.replace(/\n/g, '<br>');
}
