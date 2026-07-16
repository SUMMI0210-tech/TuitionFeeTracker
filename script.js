let students = JSON.parse(localStorage.getItem("students")) || [];


// ADD STUDENT

function addStudent(){


let student = {


name:
document.getElementById("studentName").value,


className:
document.getElementById("studentClass").value,


schoolName:
document.getElementById("schoolName").value,


joiningDate:
document.getElementById("joiningDate").value,


monthlyFee:
document.getElementById("monthlyFee").value,



fees:[

{

month:
new Date().toLocaleString(
'default',
{month:'long'}
),


status:"Pending",


paidDate:""

}

]


};



students.push(student);


saveData();

displayStudents();



}




// DISPLAY STUDENTS

function displayStudents(){


let output="";


students.forEach((student,index)=>{


output+=`

<div class="student">


<h2>
👨‍🎓 ${student.name}
</h2>



<p>
🏫 School:
${student.schoolName}
</p>



<p>
📖 Class:
${student.className}
</p>



<p>
📅 Joining:
${student.joiningDate}
</p>



<p>
💰 Monthly Fee:
₹${student.monthlyFee}
</p>



<h3>
Fee Details
</h3>


`;



student.fees.forEach((fee,feeIndex)=>{


output+=`

<p>

<b>
${fee.month}
</b>


<br>


Status:

${
fee.status=="Paid"
?
"🟢 Paid"
:
"🔴 Pending"
}


<br>


Paid On:

${fee.paidDate || "-"}


</p>



<button onclick="markPaid(${index},${feeIndex})">

💰 Mark Paid

</button>



<button onclick="editFee(${index},${feeIndex})">

✏️ Edit Month

</button>



<hr>


`;



});





if(checkReminder(student)){


output+=`

<div class="reminder">

🔔 Reminder:

${student.name}'s fee is due

</div>


`;

}


output+=`



<button onclick="editStudent(${index})">

✏️ Edit Student

</button>




<button onclick="addNewFee(${index})">

➕ Add Month Fee

</button>





<button onclick="deleteStudent(${index})">

🗑 Delete Student

</button>




</div>


`;



});



document.getElementById("studentList").innerHTML=output;



updateDashboard();



}





// MARK PAID

function markPaid(studentIndex,feeIndex){



let fee =
students[studentIndex].fees[feeIndex];



fee.status="Paid";


fee.paidDate =
new Date()
.toISOString()
.split("T")[0];



saveData();

displayStudents();


}







// EDIT STUDENT


function editStudent(index){


let student =
students[index];



student.name =
prompt(
"Student Name",
student.name
);



student.className =
prompt(
"Class",
student.className
);



student.schoolName =
prompt(
"School Name",
student.schoolName
);



student.joiningDate =
prompt(
"Joining Date",
student.joiningDate
);



student.monthlyFee =
prompt(
"Monthly Fee",
student.monthlyFee
);



saveData();

displayStudents();



}







// ADD NEW MONTH FEE


function addNewFee(index){



let month =
prompt(
"Enter Month"
);



let status =
prompt(
"Paid or Pending"
);



let paidDate="";



if(status=="Paid"){


paidDate =
prompt(
"Payment Date"
);


}



students[index]
.fees.push({


month:month,


status:status,


paidDate:paidDate


});



saveData();

displayStudents();



}







// EDIT MONTH


function editFee(studentIndex,feeIndex){



let fee =
students[studentIndex]
.fees[feeIndex];



fee.month =
prompt(
"Month",
fee.month
);



fee.status =
prompt(
"Paid or Pending",
fee.status
);



if(fee.status=="Paid"){


fee.paidDate =
prompt(
"Paid Date",
fee.paidDate
);


}



saveData();

displayStudents();


}








// DELETE STUDENT


function deleteStudent(index){


let confirmDelete =
confirm(
"Delete this student?"
);



if(confirmDelete){


students.splice(index,1);


saveData();

displayStudents();


}


}







// SIMPLE REMINDER SYSTEM

function checkReminder(student){



let lastFee =
student.fees[
student.fees.length-1
];



if(lastFee.status=="Pending"){

return true;

}



if(lastFee.paidDate){


let paid =
new Date(lastFee.paidDate);


let today =
new Date();



let difference =
(today-paid)
/
(1000*60*60*24);



if(difference>=30){

return true;

}


}



return false;


}







// DASHBOARD UPDATE


function updateDashboard(){


let total =
students.length;



document.getElementById(
"totalStudents"
).innerHTML=total;



}








// SAVE DATA


function saveData(){


localStorage.setItem(

"students",

JSON.stringify(students)

);


}






// LOAD DATA

displayStudents();