
// http://localhost:3000/

/*

        <----    GET     ------>

*/
// async function hari(){
//     try{
//         let res = await fetch('http://localhost:3000/students');
//         let data = await res.json();
//         console.log(data);
//     }catch(err){
//         console.log(err);
//     }
// }
// hari();

/*

      <-----   POST     ------>

*/

// async function hari(){
//     try{
//         let res = await fetch('http://localhost:3000/students',{
//             method : 'POST',
//             headers : {
//                 'Content-Type' : 'application/json'
//             },  
//             body : JSON.stringify({
//                 id : 4,
//                 name : 'Ravi',
//                 age : 24,
//                 city : 'Delhi'
//             })  
//         });
//         let data = await res.json();
//         console.log(data);
//     }catch(err){
//         console.log(err);
//     }   
// }
// hari();

/*
        <-----   PUT    ------>

*/

// async function hari(){
//     try{
//         let res = await fetch('http://localhost:3000/students/2',{
//             method : 'PUT',
//             headers : {
//                 'Content-Type' : 'application/json'
//             },  
//             body : JSON.stringify({
//                 id : 2,
//                 name : 'sai',
//                 age : 23,
//                 city : 'hyd'
//             })  
//         });
//         let data = await res.json();
//         console.log(data);
//     }catch(err){
//         console.log(err);
//     }   
// }
// hari();

/*
        <-----   PATCH   ------>
*/

// async function hari(){
//     try{
//         let res = await fetch('http://localhost:3000/students/2',{
//             method : 'PATCH',
//             headers : {
//                 'Content-Type' : 'application/json'
//             },  
//             body : JSON.stringify({
          
//                 age : 25
//             })  
//         });
//         let data = await res.json();
//         console.log(data);
//     }catch(err){
//         console.log(err);
//     }   
// }
// hari();

/*
        <-----   DELETE   ------>
*/  
async function hari(){
    try{
        let res = await fetch('http://localhost:3000/students/2',{ 
            method : 'DELETE'
        });
        let data = await res.json();
        console.log(data);
    }catch(err){
        console.log(err);
    }       
}
hari();
