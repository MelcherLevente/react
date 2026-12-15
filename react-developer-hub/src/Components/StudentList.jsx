import { students } from "../data/students";
import StudentCard from "./StudentCard";

// let students = []
// students.forEach(student => {
//     name: student.name,

// });
let skillsTomb = ['python', 'js']
export default function StudentList(){
    return (
        <StudentCard name="a"
        grade="8.A"
        age="16"
        github="abc"
        image="../images/student1.jpg"
        skills={skillsTomb}
        active={true}>

        </StudentCard>
    )
}