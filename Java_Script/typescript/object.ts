let empDetails:{

    empId:number,
    empName:string,
    department?:string,
    isactive:boolean,
    salary:number,
    location?:string

}={

    empId:1023,
    empName:"Naveen",
    department:"QA",
    isactive:false,
    salary:60000,
};

console.log(empDetails.empId);
console.log(empDetails.empName);
console.log(empDetails.department);
console.log(empDetails.isactive);
console.log(empDetails.salary);

empDetails.salary=90000;
empDetails.isactive=true;

empDetails.location="Chennai";
delete empDetails.department;

console.log(empDetails);
