import { students } from "../data/students"
import { projects } from "../data/projects"

export default function Statistics(){
    return(
        <div>
            <table>
                <tr>
                    <td>tanulók száma: {students.length}</td>
                    <td></td>
                </tr>
            </table>
        </div>
    )
}