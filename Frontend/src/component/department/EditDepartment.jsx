import React, { useEffect , useState} from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const EditDepartment = () => {
    const { id } = useParams();
    const [departments, setDepartments] = useState({});
    const [depLoading, setDepLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const fetchDepartments = async () => {
          try{
            const response = await axios.get(`http://localhost:5000/api/department/${id}`,{
              headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
            });
                
               setDepartments(response.data.department);
          }catch(error){
            if(error.response&&!error.response.data.success){
              alert(error.response.data.error);
            }
          }
          finally{
            setDepLoading(false);
          }
        }
      
        fetchDepartments();
      },[])
      
      const handleChange=(e)=>{
        const {name,value}=e.target;
        setDepartments({
            ...departments,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            
            const response = await axios.put(`http://localhost:5000/api/department/${id}`,departments,{
                headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}
            });
            if(response.data.success){
                navigate("/admin-dashboard/departments");
            }
            
        }catch(error)
        {
            if(error.response&&!error.response.data.success){
                alert(error.response.data.error);
            }
        }
    }
  return (
    <>{depLoading?<div>loading</div>:
    <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96'>
            <h2 className='text-2xl font-bold mb-6'>Edit Department</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="Dep_Name" className='text-sm font-medium text-gray-700'> Department Name </label>
                    <input type="text" name='dep_name' placeholder='Enter Department Name' className='mt-1 w-full p-2 border border-gray-300 rounded-md' required
                    onChange={handleChange}
                    value={departments.dep_name}/>
                </div>
                <div>
                    <label htmlFor="description" className='block text-sm font-medium text-gray-700' >Description</label>
                    <textarea name="description" placeholder='description'className='mt-1 p-2 block w-full border border-gray-300 rounded-md' rows="4" onChange={handleChange} value={departments.description}></textarea>
                </div>
                <button type='submit' className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded'>Edit Department</button>
            </form>
        </div>
        }</>
  )
}



export default EditDepartment