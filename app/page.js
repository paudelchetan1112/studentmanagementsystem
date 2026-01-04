import dbConnect from "../lib/db";
import Dashboard from "./dashboard";


export default async function Home() {
await dbConnect();
  return (
    <div className="bg-white grid-cols-2">
    
<Dashboard/>
 
    </div>
  );
}
