import { useForm } from "react-hook-form"

function Form() {
    const { register, handleSumbit } = useForm();

    function SumbitForm(data){
          console.log(data);
    }

    return (
        <>
            <form onSubmit={handleSumbit(SumbitForm)}>
                <div>
                    <lable htmlfor="first">Name :</lable>
                    <input id="first" {...register('name')}></input>
                </div>
                <div>
                    <lable htmlfor="second">password :</lable>
                    <input id ="second"{...register('Password')}></input>
                </div>
                <div>
                    <lable htmlfor="third">Age :</lable>
                    <input id="third" {...register('age')}></input>
                </div>
            </form>
        </>
    )
}

export default Form