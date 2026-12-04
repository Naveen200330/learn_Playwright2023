import axios from "axios";

async function createIssue(){

const response=await axios.post("https://amnaveen2003.atlassian.net//rest/api/2/issue",
//Request Body
{
"fields":{
"project":{
    "key":"PJ"
},
"issuetype":{
    "name":"Bug"
},
"summary": "Login page issue with application not working as expected",
"description":"Login failed_issue created by Playwright API to get response data"
}
},
//Headers
{
headers:{
    "Content-Type": "application/json"
},
auth:{
    "username":"amnaveen2003@gmail.com",
    "password":"ATATT3xFfGF0j6B4rE2FZUdqj4PwtSW-rhYEylxf7-RLPwWFJADqeKdnkS6O3DdrU4D-YyAoP-puvvb8awJhpRkcbvUNDSHGB3kP3sMK0sJ_WBCA52J3YjEZjmILpp4xOIxJfEpQLV7T8oebY3WKQyjTOABS1EIclsm-sEofXqGOphKNqEtYz8o=2D72CE1C"
}
}
)

console.log(response.data)

}

createIssue();