export default function ProjectCard({title, technology, completed}){
    return(
        <div>
            <h3>{title}</h3>
            <h6>{technology}</h6>
            <p>{completed ? 'Befejezett projekt' : 'Fejlesztés alatt'}</p>
        </div>
    )
}