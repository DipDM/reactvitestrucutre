import { useEffect, useState } from "react";

function NavBar() {


    const [count, setCount] = useState(0);
    const [alpha, setAlpha] = useState('A');


    if (count == 0) {
        document.title = "WebPage is not counting";
    }
    else if (count > 0) {
        document.title = "WebPage is counting ";
    }
    
    
    // useEffect(() => {
    //     if(count== 0){
    //         document.title = "WebPage is not counting";
    //     }
    //     else if(count > 0){
    //         document.title = "WebPage is counting ";
    //     }
    // }, [count])

    return <>

        <div onScroll={() => setCount(count + 1)}>This is Componnent im making</div>
        {/* <div className=""><h2>Menu</h2>
    <h2>Contact</h2>
    <h2>About Us</h2>
    <h2>Follow</h2></div> */}
        <p>{document.title}</p>
        <p>{count}</p>
        <button onClick={() => setCount(count + 1)}>Abcd</button>
        <p>{alpha}</p>
        <button onClick={() => setAlpha(String.fromCharCode(alpha.charCodeAt(0) + 1))}>Alpha increase</button>
        <button onClick={() => { setAlpha('a'), setCount(0) }}>Reset</button>
    </>
}

export default NavBar;