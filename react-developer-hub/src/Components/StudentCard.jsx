import SkillBadge from "./SkillBadge";

export default function StudentCard({name, grade, age, image, github, skills, active}){
    let githubLink = github ? `https://github.com/${github}` : '#'
    return (
        <article>
            <img src={image} alt={name}/>
            <h3>{name.toUpperCase()} - {grade}</h3>
            <p>Életkor: {age}</p>
            <a href={githubLink}>{github !== "" ? `Github: ${github}` : 'Nincs Github-profil'}</a>
            <p>Skillek száma: {skills.length}</p>
        </article>
    )
}