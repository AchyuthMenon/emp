import style from './Employeecard.module.css';



function Employeecard(props){
    return(<>
    <div className={style.employeecard}>

        <div className={style.id}>{props.id}</div>
        <div className={style.name}>{props.name}</div>
        <div className={style.email}>{props.email}</div>
        <div className={style.age}>{props.age}</div>
        <div className={style.city}>{props.city}</div>
        <div className={style.country}>{props.country}</div>
        <div className={style.avatar}><img src={props.avatar} alt="avatar"/></div>
        <div className={style.status}>{props.status}</div>
        <div className={style.skills}>{props.skills.join(", ")}</div>
        <div className={style.hobby}>{props.hobby}</div>
        <div className={style.profilePic}><img src={props.profilePic} alt="profilePic"/></div>
        <div className={style.coverPic}><img src={props.coverPic} alt="coverPic"/></div>
        <div className={style.favoriteFoodPic}><img src={props.favoriteFoodPic} alt="favoriteFoodPic"/></div>






    </div>
    



    
    
    
    
    
    </>)
}
export default Employeecard;