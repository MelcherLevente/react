export default function CourseCard({course, teacher, classCount}){
    return (
    <div id="CourseCard">
        <p>{course} - <b>Oktató:</b> {teacher} - {classCount} óra</p>
    </div>
    )
}