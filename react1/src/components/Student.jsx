export default function Student({name, present}){
    return present ? <p>{name} ✅</p> : <p>{name} ❌</p>
}