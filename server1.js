//  import express
const express =  require('express');

const fs = require('fs');

// instantieite to  PORT
const PORT = 3000;

const { v4: uuid} = require('uuid')

const studentDb = require('./studentDb.json');

// instantiate your express
const app = express();

// use the express body-parser
app.use(express.json());

// welcome  page response
app.get('/', (req,res)=>{
res.send(' welcome to festac hub');
})
const writeToDb =(content) =>{
fs.writeFile('./studentDb.json', JSON.stringify(content, null, 2),'utf-8', (error,body)=>{
    if (error) {
        console.log('Error write to file');
        
        
    }else{
        // data: student;
    }
    
})
}

//  to create a new studnet
 app.post('/create-student', (req,res)=>{
    console.log('Request Body', req.body);
    
    const{ id, name, age, isMarried,gender, role
    } = req.body;
    const student = {
        id: uuid(),
        name,
        role,
        gender,
        isMarried,
        age
    };
 studentDb.push(student);
//  invoke the write to DB function
 writeToDb(studentDb);
res.status(201).json({
message:"student created suceesfully ",
data:student
}) 
 })
 
// get all student in the database

app.get('/student', (req,res)=>{
    if (studentDb.length >0) {
        res.status(200).json({
            message:'All student in this database',
            data:studentDb,
            
        })
        console.log();
        
        
    }else{
        res.status (200).json({
            message:" no student available"
        })
    }
});
// get a single student 
app.get('/student/:id', (req,res)=>{
    const studentId = req.params.id;
    // const student = studnetDb.find((student)=> student.id === req.params.id)
    const student = studentDb.find((student)=> student.id === studentId)
    if(!student) {
        res.status(404).json({
            message:'student not found'
        })
    }else {
        res.status(200).json({
            message: 'student  found',
            data: student,
        })
    }
})

// update the student

app.put('/student/:id', (req,res)=>{
    // get the student id from the param
    const studentId = req.params.id;
    // Extract the required feilds from the request body
     const{ id, name, age, isMarried,gender, role
    } = req.body;
    // find a particulr student by their id
    const studentIndex = studentDb.findIndex((student)=> student.id === studentId);
    if(studentIndex === -1) {
        res.status(404).json({
            message:'student not found'
        })
    }else {
            // update the student data if Exist
        const updateData = {
        name,
        role,
        gender,
        isMarried,
        age
    };
    studentDb[studentIndex] = {... studentDb[studentIndex], ...updateData};

    console.log(studentDb[studentIndex]);
    writeToDb(studentDb);
    
        res.status (200).json({
            message:" student updated successfully",
            data: studentDb[studentIndex],
        });
    }

    
})

app.delete('/delete-student/:id', (req,res)=>{
    const studentId = req.params.id;
    const studentIndex = studentDb.find((student)=> student.id === studentId)
    if(studentIndex !== -1){
        // deleteId = studentDb[student];
        studentDb.splice(studentIndex, 1);

        writeToDb(studentDb);

        res.status(200).json({
            message:'student deleted ',
        })
    }else{
        req.status(404).json({
            message: 'student not deleted',
            data: student
        })
    }

})

// listen to a PORT
app.listen(PORT,()=>{
    console.log(`sever is running on PORT: ${PORT}, studentDb`);
    
})



