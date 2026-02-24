import { useForm } from "react-hook-form";

function Form(){
    const {register,handleSubmit,formState: { errors },}=useForm();//We will discuss it 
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
                <input id="first" {...register("name",
                    {
                        required:"Name can't be empty",
                    }
                )}/>
                {errors.name && <span>{errors.name.message}</span>}
                <br/>
                <label htmlFor="second">Age:</label>
                <input id="second"{...register("age",
                    {
                        min:{
                            value:19,
                            message:"Minimum age shoul be 19"
                        },
                        max:{
                            value:80,
                            message:"MAximum age should be 80"
                        }
                    }
                )}/>
                {errors.age && <span>{errors.age.message}</span>}
                <br/>
                <label htmlFor="third">Password:</label>
                <input id="third" {...register("password")}/>
                <button type="submit">Submit</button>
        </form>
        </>
    )
}
export default Form;