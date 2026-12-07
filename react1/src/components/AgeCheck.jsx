export default function AgeCheck({kor}){
    return <p>Belépés: {kor >= 18 ? 'Engedélyezve' : 'Elutasítva'}</p>
}