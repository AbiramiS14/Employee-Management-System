let employees = [];
const employeeForm = document.getElementById('employeeForm');

function addEmployee(){

    let name = document.getElementById("name").value.trim();
    let salary = Number(document.getElementById("salary").value);
    let department = document.getElementById("department").value.trim();

  
    if(name === "" || salary <= 0 || department === ""){
        alert("All fields are required!");
        return;
    }
    
    name = name.toUpperCase();

    let emp = {name, salary, department};
    employees.push(emp);

    let json = JSON.stringify(emp);
    console.log("JSON:", json);

    let parsed = JSON.parse(json);
    console.log("Parsed:", parsed);
   
    alert("Successfully Added Employee");
}

function lastDelete(){
    if(employees.length === 0){
        alert("No employees to delete");
        return;
    }
    employees.pop();
    showEmployee();
}


function firstDelete(){
    if(employees.length === 0){
        alert("No employees to delete");
        return;
    }
    employees.shift();
    showEmployee();
}


const display = (list) => {

    let output = document.getElementById("output");
    output.innerHTML = "";

 
    let copyEmployees = [...list];

  
    for(const emp of copyEmployees){

      
        const {name, salary, department} = emp;

        let status = salary > 30000 ?
            `<span class="high">High Salary</span>` :
            `<span class="low">Low Salary</span>`;

        output.innerHTML += `
        <div class="card">
            <h3>${name}</h3>
            <p>Salary: ₹${salary}</p>
            <p>Department: ${department}</p>
            <p>${status}</p>
        </div>`;
    }
};

function showEmployee(){
    if(employees.length === 0){
        document.getElementById("output").innerHTML = "<h2>No Employees Added</h2>";
        return;
    }
    display(employees);
}

function averageSalary(){
    if(employees.length === 0){
        alert("No employees");
        return;
    }

    let total = employees.reduce((acc, e) => acc + e.salary, 0);
    let avg = total / employees.length;

    document.getElementById("output").innerHTML =
    `<h2>Average Salary: ₹${avg.toFixed(2)}</h2>`;
}

function fakeLoading(){
    return new Promise(resolve=>{
        document.getElementById("loading").innerText="Loading employees...";
        setTimeout(()=>{
            document.getElementById("loading").innerText="";
            resolve();
        },2000);
    });
}

async function loadAPI(){

    await fakeLoading();

    const res = await fetch("https://jsonplaceholder.org/users");
    const data = await res.json();

    for(let i=0;i<data.length;i++){

        let user = data[i];

        let emp = {
            name: user.name.toUpperCase(),
            salary: Math.floor(Math.random()*40000)+20000,
            department: user.company.bs
        };
        employees.push(emp);
    }
    showEmployee();
}