
import React, { useEffect, useState } from "react";
import axios from "axios";
const Adoptpet = () => {
      var [user, SetUserData] = useState([]);
              function userFetch() {
                axios.get(`http://localhost:4000/api/adoption-requests`).then((res) => {
                  SetUserData(res.data);
                });
              }
  return (
    <div>Adoptpet</div>
  )
}

export default Adoptpet