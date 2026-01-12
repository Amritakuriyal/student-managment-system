const form = document.getElementById("studentform");
const tablebody= document.getElementById("studentTableBody");
const message= document.getElementById("message");
let students = JSON.parse(localStorage.getItem("students"))||[];
//load students on page load
function loadStudents(){
    tablebody.innerHTML="";
    students.forEach((student, index) => {
        const row=
        document.createElement("tr");
        row.innerHTML=`
        <td>${student.name}</td>
        <td>${student.course}</td>
        <td>${student.email}</td>
        <td>${student.phone}</td>
        <td>
        <button class="delete-btn" onclick="deleteStudent(${index})">
        <i class="fa fa-trash"></i>
        </button>
        </td>
        `;
        tablebody.appendChild(row);
        
    });
}
loadStudents();
//Add students
form.addEventListener("submit",function(e){
    e.preventDefault();
    const student={
        name:
        document.getElementById("name").value,
        course:
        document.getElementById("course").value,
        email:
        document.getElementById("email").value,
        phone:
        document.getElementById("phone").value,
            };
            students.push(student);
            localStorage.setItem("students",JSON.stringify(students));
            loadStudents();
            form.reset();
            showMessage("Student added successfully");
});
// Delete student
function deleteStudent(index){
    if(confirm("Are you sure you want to delete this student?")){
        students.splice(index,1);
        localStorage.setItem("students",JSON.stringify(students));
        loadStudents();
        showMessage("student deleted");
    }
}
// Show message
function showMessage(text){
    message.textContent = text;
    setTimeout(() => {
        message.textContent="";
        
    }, 3000);
}

