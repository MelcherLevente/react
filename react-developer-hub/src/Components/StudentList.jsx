import { students } from "../data/students";
import StudentCard from "./StudentCard";

export default function StudentList(){
    return (
        <section className="flex flex-row gap-x-5 place-content-center">
            {students.map(student =>
                <StudentCard key={student.id}
                name={student.name}
                grade={student.className}
                age={student.age}
                github={student.github}
                image={student.image}
                skills={student.skills}
                active={student.active}
                />
            )}
        </section>
        
    )
}