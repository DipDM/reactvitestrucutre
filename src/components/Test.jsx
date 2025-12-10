import { useEffect, useState } from "react";

function Test() {
    const [BoolBal,SetBoolBal] = useState(true);

    return (
        <>
            <div>
                <p>Q. Can you describe React?</p>
                <p className="an" >Ans. React is frontend library used for creating frontend applications.</p>
                {/* <button onClick={SetBoolBal(false?true:false)}>Show Answer</button> */}
                <p>dasda</p>
            </div>

        </>
    )
}
export default Test;

