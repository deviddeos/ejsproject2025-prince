const Student = require('../models/Student');
const cloudinary = require('cloudinary').v2;


async function addStudent(req,res) {
    try {
        
        let result;
        if(req.file) {
            cloudinary.config({
                cloud_name: 'dezwajyx9',
                api_key: '115759516773756',
                api_secret: 'PKUY4ZGUKyon30Joriq4hDqrWls'
            })
            result = await cloudinary.uploader.upload(req.file.path);
            
        }
        
        let student = new Student(req.body);
        if(req.file) {
            student.studentImage = result.secure_url;
        }
        await student.save();
       


        let students = await Student.find({});
        res.render('studentlist', {
            students: students
        });  
    } catch (error) {
        console.log(error)
        
    }
}


async function deleteStudent(req, res) {
    try {
        let studentId = req.params._id;
        await Student.deleteOne({ _id: studentId});
        let students = await Student.find({});
        res.render('welcomeadmin',{
            students: students
        })
    } catch (error) {
        console.log('Can not delete the Student', error)
    }
}


async function openEitPage(req, res) {
    try {
        let studentId = req.params._id;
        let student = await Student.findOne({ _id: studentId });
        if(student) {
            res.render('studentEditPage', {
                student: student
            });
        }
    } catch (error) {
        console.log('Can not Edit this page, ',error);
    }
}


async function editStudent(req, res) {
    try {
        const studentId = req.params._id;
        let student = await Student.findOne({ _id: studentId });
        if(student) {
            student.rollNo = req.body.rollNo;
            student.studentName = req.body.studentName;
            student.fatherName = req.body.fatherName;
            student.course = req.body.course;
            student.branch = req.body.branch;
            student.yearOfAdmisson = req.body.yearOfAdmisson;

            await student.save();

            let students = await Student.find({});
            res.render('welcomeadmin', {
                students: students
            })

        } else {
            res.end("Student not found...!");
        }
    } catch (error) {
        console.log('Can not submit your updated Data of student.', error)
    }
}

module.exports = {
    addStudent,
    deleteStudent,
    openEitPage,
    editStudent
}