
const calculator = require("./Calculator");
const fs = require("fs");
const http = require("http");

// console.log(calculator.add(12,34));
// console.log(calculator.sub(12,56));

// console.log("hello this is my first class of node js ");

///syntax 
// fs.writeFile("filename" , "data" , callback )


// fs.writeFile("student.txt" , "hello world" , (err) => {
//     if (err) {
//         console.log(err);
//     } else{
//         console.log("file created successfully");
//     }
// })


//// syntax 
/// fs.readFile("filename" , "utf8" , callback);


// fs.readFile("student.txt" , "utf8" , (err , data) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log(data);
//     }
// })

// fs.appendFile("student.txt" , "\nCourse MERN stack" , (err) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log("data added successfully");
//     }
// })


// fs.unlink("student.txt" , (err) => {
//     if (err) {
//         console.log(err)
//     } else {
//         console.log("file deleted successfully");
//     }
// })


// fs.mkdir("student" , (err) => {
//     if(err) {
//         console.log(err)
//     } else {
//         console.log("folder created successfully");
//     }
// })


// fs.readdir("." , (err , files) => {
//     if (err) {
//         console.log(err)
//     } else {
//         console.log(files);
//     }
// } )

// fs.rmdir("student" , (err) => {
//     if(err) {
//         console.log(err)
//     } else {
//         console.log("folder deleted successfully");
//     }
// })

// fs.rename("student.txt" , "studentData.txt" , (err) => {
//     if (err) {
//         console.log(err)
//     } else {
//         console.log("file renamed");
//     }
// })





const server = http.createServer((req , res) => {
    // res.end("welcome to Node.js backend");
   


    if (req.url === "/") {
        res.end("welcome to home page");
    } else if (req.url === "/about") {
        res.end("welcome to about page ");
    }else {
        res.writeHead(404 , {
            "Content-Type" : "text/plain"
        });
        res.end("404 page not found")
    }
});


server.listen(5000 , () => {
    console.log("server running on port 5000");
})





