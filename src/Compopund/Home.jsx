import { team } from "../assets/Data";
function Home(){
    return(
        <div>
            <div className="container">
                <h1 className="text-center text-primary">Employee Detelis</h1>
                <table className="table table-bordered table-hover ">
                   <thead className="table table-dark">
                       <tr>
                           <th>ID</th>
                           <th>Name</th>
                           <th>Role</th>
                           <th>Image</th>
                        </tr>
                    </thead>
                    <tbody className="table table-hover table-striped">
                        {team.map((member)=>{
                            return(
                                <tr>
                                    <td>{member.id}</td>
                                    <td>{member.name}</td>
                                    <td>{member.role}</td>
                                    <td><img src={member.image} alt="Employee name" width="80" height="80" 
                                    style={{objectFit:"cover",borderRadius:"50%"}}/></td> 
                                </tr>
                            )}
                         )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default Home;