import useEffect from 'react'
import useState from 'react'
export default function Api()
{
    let url ="https://jsonplaceholder.typicode.com/posts";
    let [user,setUser]=useState([]);
    useEffect(()=>{
        fetch().then(response=>response.json()).then(data=>setUser(data)).catch(err=>console.log(err));
    })
    return(
        <>
        <table>
            <thead>
                <tr>
                    <th>User:</th>
                    <th>Name:</th></tr></thead>
                    <tbody>
                        {
                        user.map(use=>(
                            <tr>
                                <td>{use.UserId}</td>
                            </tr>))}</tbody></table></>
    );
}