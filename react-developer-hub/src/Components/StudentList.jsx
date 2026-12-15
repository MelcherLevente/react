import { students } from "../data/students";
import StudentCard from "./StudentCard";

let students = students.map()

let skillsTomb = ['python', 'js'] //test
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