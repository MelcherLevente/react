import SkillBadge from "./SkillBadge";

export default function StudentCard({name, grade, age, image, github, skills, active}){
    let githubLink = github ? `https://github.com/${github}` : '#'
    return (
        <article className="m-10 justify-items-center">
            <img className="w-50" src={image} alt={name}/>
            <h4>{name.toUpperCase()} - {grade}</h4>
            <h5>{active ? 'Aktív tanuló' : 'Inaktív tanuló'}</h5>
            <p>Életkor: {age}</p>
            <a href={githubLink}>{github !== "" ? `Github: ${githubLink}` : 'Nincs Github-profil'}</a>
            <p>Skillek száma: {skills.length}</p>
            <ul>
                {skills.map(skill =>
                    <SkillBadge skillBadge={skill}/>
                )}
            </ul>
            {skills.length>=3 && <p>Kiemelt tanuló</p>}
        </article>
    )
}