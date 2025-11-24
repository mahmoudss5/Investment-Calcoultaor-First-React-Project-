export default function InputField({title,handleInputChange, investment,value}){

    return(
        <p >
            <label htmlFor={title}>{title}</label>
            <input type="number"
                   onChange={(e)=>handleInputChange(title,e.target.value)}
                   value={value}
                   id={title}
            name={title}/>
        </p>
    )

}