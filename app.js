let data={members:[],savings:0,loans:0,balance:0};

function update(){
 document.getElementById('members').innerHTML=data.members.length;
 document.getElementById('savings').innerHTML='$'+data.savings;
 document.getElementById('loans').innerHTML=data.loans;
 document.getElementById('balance').innerHTML='$'+data.balance;
}

function addMember(){
 let n=document.getElementById('name').value;
 data.members.push({name:n,savings:0,loan:0});
 draw();
}

function draw(){
 let t=document.getElementById('memberTable');
 t.innerHTML='<tr><th>Name</th><th>Savings</th><th>Loan</th></tr>';
 data.members.forEach(m=>{
 t.innerHTML+=`<tr><td>${m.name}</td><td>${m.savings}</td><td>${m.loan}</td></tr>`;
 });
 update();
}

function deposit(){
 let n=depositMember.value;
 let a=Number(depositAmount.value);
 let m=data.members.find(x=>x.name==n);
 if(m){m.savings+=a;data.savings+=a;}
 draw();
}

function giveLoan(){
 let n=loanMember.value;
 let a=Number(loanAmount.value);
 let m=data.members.find(x=>x.name==n);
 if(m){m.loan+=a;data.loans++;data.balance+=a;}
 draw();
}

function giveaway(){
 if(data.members.length)
 winner.innerHTML="Winner: "+data.members[Math.floor(Math.random()*data.members.length)].name;
}

function report(){
 report.innerHTML=JSON.stringify(data,null,2);
}

update();