import students from "../../src/data/studentsData.js";
import teachers from "../../src/data/teacherData.js";

/*------------------Elementos por id ----------------------*/
const buttonStudents =  document.getElementById("buttonStudents"); 


function setMessage(element, message, type = "success") {

    if (!element) return;

    element.className = `message ${type}`;
    element.textContent = message;

}


function registerStudentFromWeb(name, registrationNumber, average) {

    const student = createStudent(
        name,
        registrationNumber,
        average
    );

    console.log("Aluno cadastrado:", student);

    return student;

}


async function searchStudentFromWeb(registrationNumber) {

    console.log("Consultando aluno:", registrationNumber);

    const student = await searchStudent(registrationNumber);

    console.log("Aluno encontrado:", student);

    return student;

}


function registerTeacherFromWeb(name, subject) {

    const teacher = createTeacher(name, subject);

    console.log("Professor cadastrado:", teacher);

    return teacher;

}


function registerAbsenceFromWeb(registrationNumber) {

    addAbsence(registrationNumber);

    console.log(
        "Falta registrada para a matrícula:",
        registrationNumber
    );

}


function getAbsenceFromWeb(registrationNumber) {

    const total = getAbsence(registrationNumber);

    console.log(
        "Faltas do aluno:",
        total
    );

    return total;

}


function getStatisticsFromWeb() {

    const statistics = getStatistics();

    console.log(
        "Estatísticas:",
        statistics
    );

    return statistics;

}


function getTotalAbsencesFromWeb() {

    const total = getTotalAbsences();

    console.log(
        "Total de faltas:",
        total
    );

    return total;

}
/* School Management System - app.js/ parte do web ... */

const content = document.getElementById("content");

const menuItems = document.getElementsByClassName(
    ".sidebar .menu-item, .navbar .menu-item"
);

let currentPage = "dashboard";


function navigateTo(page) {

    currentPage = page;

    switch (page) {

        case "dashboard":
            showDashboard();
            break;

        case "alunos":
            showStudents();
            break;

        case "professores":
            showTeachers();
            break;

        case "turmas":
            showClasses();
            break;

        case "disciplinas":
            showSubjects();
            break;

        case "faltas":
            showAbsences();
            break;

        case "relatorios":
            showReports();
            break;

        case "calendario":
            showCalendar();
            break;

        case "configuracoes":
            showSettings();
            break;

        default:
            showDashboard();
    }

    setActiveMenu(page);
}


function showDashboard() {

    content.innerHTML = `
        <h2>DASHBOARD</h2>
        <p>Visão geral do sistema.</p>

        <div class="cards">

            <div class="card">
                <h3>128</h3>
                <p>Total de Alunos</p>
                <button class="button" onclick="showStudents()">
                    Ver detalhes
                </button>
            </div>

            <div class="card">
                <h3>24</h3>
                <p>Professores</p>
                <button class="button" onclick="showTeachers()">
                    Ver detalhes
                </button>
            </div>

            <div class="card">
                <h3>15</h3>
                <p>Turmas Ativas</p>
                <button class="button" onclick="showClasses()">
                    Ver detalhes
                </button>
            </div>

            <div class="card">
                <h3>92%</h3>
                <p>Taxa de Frequência</p>
                <button class="button" onclick="showReports()">
                    Ver detalhes
                </button>
            </div>

        </div>

        <div class="activities">
            <h3>Atividades Recentes</h3>
            <p>Novas atividades aparecerão aqui.</p>
        </div>

        <div class="notices">
            <h3>Avisos Importantes</h3>
            <p>Nenhum aviso importante no momento.</p>
        </div>
    `;
}


function showStudents() {

    content.innerHTML = `
        <h2>ALUNOS</h2>
        <p>Gerenciamento dos alunos cadastrados.</p>

        <div class="card">
            <h3>Lista de Alunos</h3>
            <p>Consulte e gerencie os alunos do sistema.</p>

            <button class="button" onclick="listStudents()">
                Ver alunos
            </button>
        </div>
    `;
}

function showStudents2(){
   alert("Botao funcionando");
}


function listStudents() {

    content.innerHTML = `
        <h2>LISTA DE ALUNOS</h2>

        <div class="card">
            <h3>Alunos</h3>

            <p>• Anny — Turma A</p>
            <p>• Lucas — Turma A</p>
            <p>• Maria — Turma B</p>
            <p>• João — Turma B</p>

            <button class="button" onclick="navigateTo('dashboard')">
                Voltar
            </button>
        </div>
    `;
}


function showTeachers() {

    content.innerHTML = `
        <h2>PROFESSORES</h2>
        <p>Gerenciamento dos professores.</p>

        <div class="card">
            <h3>Professores cadastrados</h3>
            <p>Consulte os professores registrados no sistema.</p>
        </div>
    `;
}


function showClasses() {

    content.innerHTML = `
        <h2>TURMAS</h2>
        <p>Gerenciamento das turmas da escola.</p>

        <div class="card">
            <h3>Turmas Ativas</h3>
            <p>15 turmas estão cadastradas atualmente.</p>
        </div>
    `;
}


function showSubjects() {

    content.innerHTML = `
        <h2>DISCIPLINAS</h2>
        <p>Disciplinas oferecidas pela escola.</p>

        <div class="card">
            <h3>Disciplinas</h3>
            <p>Consulte as disciplinas cadastradas.</p>
        </div>
    `;
}


function showAbsences() {

    content.innerHTML = `
        <h2>FALTAS</h2>
        <p>Controle de frequência dos alunos.</p>

        <div class="card">
            <h3>Frequência</h3>
            <p>A taxa geral de frequência é de 92%.</p>
        </div>
    `;
}


function showReports() {

    content.innerHTML = `
        <h2>RELATÓRIOS</h2>
        <p>Relatórios e estatísticas da escola.</p>

        <div class="card">
            <h3>Estatísticas</h3>
            <p>Consulte os dados do sistema.</p>
        </div>
    `;
}


function showCalendar() {

    content.innerHTML = `
        <h2>CALENDÁRIO</h2>
        <p>Eventos e atividades escolares.</p>

        <div class="card">
            <h3>Calendário Escolar</h3>
            <p>Os eventos serão exibidos aqui.</p>
        </div>
    `;
}


function showSettings() {

    content.innerHTML = `
        <h2>CONFIGURAÇÕES</h2>
        <p>Configurações da aplicação.</p>

        <div class="card">
            <h3>Preferências</h3>
            <p>Configurações do sistema.</p>
        </div>
    `;
}


function getPageFromText(text) {

    text = text.toLowerCase();

    if (text.includes("dashboard")) return "dashboard";
    if (text.includes("alunos")) return "alunos";
    if (text.includes("professores")) return "professores";
    if (text.includes("turmas")) return "turmas";
    if (text.includes("disciplinas")) return "disciplinas";
    if (text.includes("faltas")) return "faltas";
    if (text.includes("relatórios")) return "relatorios";
    if (text.includes("calendário")) return "calendario";
    if (text.includes("configurações")) return "configuracoes";

    return null;
}


function setActiveMenu(page) {

    menuItems.forEach(item => {

        const itemPage = getPageFromText(item.textContent);

        if (itemPage === page) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }

    });
}


function setupNavigation() {

    menuItems.forEach(item => {

        item.addEventListener("click", () => {

            const page = getPageFromText(item.textContent);

            if (page) {
                navigateTo(page);
            }

        });

    });
}


/* eentos dom addEventListener */
buttonStudents.addEventListener("click", showStudents2);






document.addEventListener("DOMContentLoaded", () => {
   setupNavigation();
   navigateTo("dashboard");

   console.log("School Management System iniciado!");
});

window.listStudents = listStudents;
window.showTeachers = showTeachers;
window.showClasses = showClasses;
window.showReports = showReports;
window.navigateTo = navigateTo;

