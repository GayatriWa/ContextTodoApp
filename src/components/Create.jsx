import { nanoid } from 'nanoid';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useContext } from 'react'
import { todocontext } from '../Wrapper';


const Create = () => {
  const [todos,settodos] = useContext(todocontext)

    const {
      register,
      handleSubmit,
      reset,
      formState:{errors}
    } = useForm();

    // const [title,settitle] =useState("");

    const SubmitHandler = (data)=>{
      data.isCompleted=false;
      data.id = nanoid();
    

    let copytodos = [...todos];
    copytodos.push(data);
    settodos(copytodos);
    toast.success("Todo created")

    // all above three line write like this to add new todos settodos([...todos,newtodos])

    reset();
  };


  return (
    <div><h1>create todos</h1>
      <form onSubmit={handleSubmit(SubmitHandler)}>
        <input 
        {...register("title",{required:"please enter some task"})}
        type="text"
        placeholder='title' />
        {errors && errors.title && errors.title.message && <small>{errors.title.message}</small>}
        <br/><br/>
        <button>create todos</button>
    </form></div>
  )
}

export default Create