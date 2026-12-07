export default function StudentCard({name, className, language, projectFinished, github}){
    return (
        <div id="StudentCard">
            <h2>{name} - {className}</h2>
            <h3>{language}</h3>
            <p>{projectFinished ? "✅ Projekt kész": "⏳ Projekt folyamatban"}</p>
            <p>{github ? `GitHub: ${github}` : "Nincs GitHub profil"}</p>
        </div>
    )
}