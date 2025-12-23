import React from "react";

const UserCard = (props) => { 
    console.log(props.data);
    return (
        <div className="user-card">
            <h3>{props.data.name.first}</h3>
            <p>{props.data.phone}</p>
            <p>{props.data.email}</p>
            <p>{props.data.location.city}, {props.data.location.state}, {props.data.location.country}</p>
            <p>{props.data.dob.age}</p>
            <p>{props.data.login.username}</p>
        </div>
    );
};

export default UserCard;