import { useForm } from "react-hook-form";
import {z} from "zod"
import { zodResolver } from '@hookform/resolvers/zod';

const formschema=z.object({
    name:z.string().min(3,"Minimum length should be 3").max(20,"Maximum length should be 20"),
    age:z.coerce.number().min(19,"Minimu age should be 19").max(80,"MAximum age should be 80"),
    confirm:z.string(),
    password:z.string().min(5,"Minimum length should be 5").max(20,"maximum length should be 20")
}).refine((data)=>data.password===data.confirm,{
    message:"Password don't match",
    path:["confirm"]
})

function ZodForm(){
    const {register,handleSubmit,formState: { errors },}=useForm({
        resolver:zodResolver(formschema)
    });//We will discuss it 
    //At present just remeber it 
    //At slowly we will decode this thing
    function SubmittedForm(data){
        console.log(data);
    }
    console.log("render")
    return(
        <>
            <form onSubmit={handleSubmit(SubmittedForm)}>
                <label htmlFor="first">Name:</label>
                <input id="first" {...register("name")}/>
                {errors.name && <span>{errors.name.message}</span>}
                <br/>
                <label htmlFor="second">Age:</label>
                <input id="second"{...register("age")}/>
                {errors.age && <span>{errors.age.message}</span>}
                <br/>
                <label htmlFor="third">Password:</label>
                <input id="third" {...register("password")}/>
                <button type="submit">Submit</button>
                <label htmlFor="fourth">Confirm Password:</label>
                <input id="fourth" {...register("confirm")}/>
        </form>
        </>
    )
}
export default ZodForm;